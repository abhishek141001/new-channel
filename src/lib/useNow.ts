"use client";

import { useSyncExternalStore } from "react";

/**
 * A single shared clock, so "12 min ago" labels tick without every card owning
 * a timer — and, more importantly, so the server snapshot is `null`.
 *
 * Rendering relative times during SSR would produce markup that disagrees with
 * the client a moment later. Components read `null` first, print the absolute
 * timestamp, and switch to relative once hydration completes.
 */

const TICK_MS = 30_000;

let now = 0;
let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (timer === null) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      for (const l of listeners) l();
    }, TICK_MS);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };
}

/** Epoch ms on the client, `null` during server render and first paint. */
export function useNow(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => (now === 0 ? (now = Date.now()) : now),
    () => null,
  );
}
