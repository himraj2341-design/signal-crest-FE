"use client";

import { useSyncExternalStore } from "react";
import { todayIso } from "@/lib/validation";

const subscribe = () => () => {};

/**
 * Today's date (YYYY-MM-DD) on the client, `undefined` during prerender —
 * so date-input limits are never frozen at build time.
 */
export function useToday(): string | undefined {
  return useSyncExternalStore(subscribe, todayIso, () => undefined);
}
