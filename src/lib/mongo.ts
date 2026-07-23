import { MongoClient, type Collection, type Db } from "mongodb";

import type { Update } from "@/lib/types";

/**
 * One shared MongoClient for the whole app.
 *
 * The client is cached on globalThis rather than a module variable so it
 * survives Next's dev hot-reload — every code change re-evaluates modules, and
 * without this each reload would open a fresh pool and leak connections until
 * Mongo refuses new ones. In production the module only evaluates once, so the
 * global is a no-op there.
 *
 * Connection is lazy: nothing dials Mongo at import time, so a missing
 * MONGODB_URI fails on the first request with a clear message instead of
 * crashing the server at boot.
 */

const DB_NAME = process.env.MONGODB_DB ?? "awaaz";
const COLLECTION = "updates";

declare global {
  var __awaazMongo: Promise<MongoClient> | undefined;
}

function connect(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Point it at your database, e.g.\n" +
        "  MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net\n" +
        "in .env.local (Atlas) or mongodb://127.0.0.1:27017 (local).",
    );
  }
  // serverSelectionTimeout keeps a wrong URI from hanging the request for the
  // driver's 30s default — fail in a few seconds with a usable error instead.
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  return client.connect();
}

function clientPromise(): Promise<MongoClient> {
  return (globalThis.__awaazMongo ??= connect());
}

export async function db(): Promise<Db> {
  return (await clientPromise()).db(DB_NAME);
}

/** The connected client, for starting a session (transactional writes). */
export function mongoClient(): Promise<MongoClient> {
  return clientPromise();
}

/** The typed updates collection. Indexes are ensured once, lazily. */
export async function updatesCollection(): Promise<Collection<Update>> {
  const database = await db();
  const col = database.collection<Update>(COLLECTION);
  await ensureIndexes(col);
  return col;
}

let indexesReady: Promise<unknown> | null = null;

function ensureIndexes(col: Collection<Update>): Promise<unknown> {
  // `id` is the app-level identity used for upserts and the full-replace diff;
  // a unique index makes that guarantee real rather than assumed. The
  // occurredAt index backs the pinned-then-newest sort.
  return (indexesReady ??= Promise.all([
    col.createIndex({ id: 1 }, { unique: true }),
    col.createIndex({ pinned: -1, occurredAt: -1 }),
  ]).catch((err) => {
    // Reset so a transient failure (e.g. the DB wasn't reachable yet) is retried
    // on the next call rather than cached forever.
    indexesReady = null;
    throw err;
  }));
}
