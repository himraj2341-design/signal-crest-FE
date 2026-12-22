"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchConsentLanguage } from "@/lib/api/leads";
import { isApiConfigured } from "@/lib/api/config";

export type ConsentLanguageState =
  | { state: "loading" }
  | { state: "ready"; text: string }
  | { state: "error"; reason: "notConfigured" | "unavailable" };

/**
 * Loads the exact consent text from GET /api/consent-language once `enabled` is true
 * (when the consumer reaches the review screen). Kept in memory only.
 */
export function useConsentLanguage(enabled: boolean) {
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled || !isApiConfigured || text !== null || failed) return;
    let cancelled = false;
    fetchConsentLanguage()
      .then((loaded) => {
        if (!cancelled) setText(loaded);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, text, failed, attempt]);

  const retry = useCallback(() => {
    setFailed(false);
    setAttempt((n) => n + 1);
  }, []);

  const consentLanguage: ConsentLanguageState = !isApiConfigured
    ? { state: "error", reason: "notConfigured" }
    : text !== null
      ? { state: "ready", text }
      : failed
        ? { state: "error", reason: "unavailable" }
        : { state: "loading" };

  return { consentLanguage, retry };
}
