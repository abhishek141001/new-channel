import { IS_SEED, seedUpdates } from "@/lib/data/seed";
import { mongoClient, updatesCollection } from "@/lib/mongo";
import type { Update } from "@/lib/types";

/**
 * The single read/write point for updates. Everything else in the app goes
 * through these four functions — pages, the API route, the live feed — so the
 * storage backend lives here and nowhere else.
 *
 * Backed by MongoDB. An empty collection means "no real reporting yet", and the
 * app falls back to the seed placeholders with the sample-data banner on, the
 * same contract the file-backed version had.
 */

/** Pinned first, then newest first. Kept identical to the query sort so the
 *  seed fallback and real data order the same way. */
function order(updates: Update[]): Update[] {
  return [...updates].sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    return Date.parse(b.occurredAt) - Date.parse(a.occurredAt);
  });
}

/** Strip Mongo's `_id` so the shape the app sees matches the `Update` type and
 *  what the API returns — the client never needs the storage key. */
function clean(docs: (Update & { _id?: unknown })[]): Update[] {
  return docs.map((doc) => {
    const { _id, ...u } = doc;
    void _id;
    return u as Update;
  });
}

/**
 * Reads degrade to seed placeholders if the database is unreachable, rather than
 * 500ing the whole site. A noticeboard people rely on to decide whether to
 * travel should stay up during a DB blip; the sample-data banner already tells
 * readers the feed isn't live, which is the honest thing to show when it isn't.
 * The failure is logged loudly so it doesn't pass unnoticed.
 */
function onReadError<T>(fallback: T, context: string): (err: unknown) => T {
  return (err) => {
    console.error(`[source] ${context} failed, serving fallback:`, err);
    return fallback;
  };
}

export async function getUpdates(): Promise<Update[]> {
  try {
    const col = await updatesCollection();
    const docs = await col
      .find({}, { projection: { _id: 0 } })
      .sort({ pinned: -1, occurredAt: -1 })
      .toArray();

    // Empty collection → placeholders, so a fresh install still renders.
    if (docs.length === 0) return order(seedUpdates);
    return clean(docs);
  } catch (err) {
    return onReadError(order(seedUpdates), "getUpdates")(err);
  }
}

/** True while the collection is empty (or unreachable) and we're rendering
 *  placeholders, which the UI announces with a site-wide banner. */
export async function isShowingSeedData(): Promise<boolean> {
  try {
    const col = await updatesCollection();
    const count = await col.estimatedDocumentCount();
    return count === 0 && IS_SEED;
  } catch (err) {
    // DB down → we're showing placeholders, so the banner should say so.
    return onReadError(IS_SEED, "isShowingSeedData")(err);
  }
}

/**
 * Used by POST /api/updates. Replaces the whole store — the scraper owns the
 * full list and sends its current view of it, keeping dedupe in one place (the
 * scraper) instead of split across two projects.
 *
 * Done as delete-all + insert inside a transaction where the deployment
 * supports one (replica set / Atlas), so a reader never sees a half-written
 * feed. On a standalone mongod without transactions it falls back to a plain
 * replace, which has a sub-second window where the collection is empty — fine
 * for a single-writer local setup.
 */
export async function replaceUpdates(updates: Update[]): Promise<void> {
  const col = await updatesCollection();
  const ordered = order(updates);

  const swap = async (session?: import("mongodb").ClientSession) => {
    const opts = session ? { session } : {};
    await col.deleteMany({}, opts);
    if (ordered.length > 0) await col.insertMany(ordered, opts);
  };

  // Transactions need a replica set or mongos. A standalone mongod (common for
  // local dev, and what mongodb-memory-server spins up) reports topology type
  // "Single" and rejects them — checking up front is cleaner than parsing the
  // wrapped error the driver throws. Atlas is always a replica set, so a
  // hosted deployment gets the atomic swap and a reader never sees a
  // half-written feed. On standalone the plain replace has a sub-second empty
  // window, which is fine for a single writer.
  const client = await mongoClient();
  // `topology` is populated at runtime once connected but isn't on the public
  // MongoClient type, so it's read through a narrow cast.
  const topology = (client as unknown as { topology?: { description?: { type?: string } } })
    .topology?.description?.type;
  const supportsTransactions = topology !== undefined && topology !== "Single";

  if (!supportsTransactions) {
    await swap();
    return;
  }

  const session = client.startSession();
  try {
    await session.withTransaction(() => swap(session));
  } finally {
    await session.endSession();
  }
}

export async function lastUpdatedAt(): Promise<string | null> {
  try {
    const col = await updatesCollection();
    const newest = await col.findOne(
      {},
      { sort: { occurredAt: -1 }, projection: { occurredAt: 1, _id: 0 } },
    );
    const t = newest ? Date.parse(newest.occurredAt) : NaN;
    return Number.isFinite(t) ? new Date(t).toISOString() : null;
  } catch (err) {
    return onReadError<string | null>(null, "lastUpdatedAt")(err);
  }
}
