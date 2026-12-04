"use client";

import { useEffect, useState } from "react";

/**
 * Client-side state that survives navigation and reloads. Every admin module
 * reads and writes its own key, so the demo behaves like a working console
 * without pretending to be a real backend.
 */
export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // Corrupt or unavailable storage: keep the in-memory defaults.
    }
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private mode or quota: keep working in memory.
    }
  }, [hydrated, key, value]);

  return [value, setValue] as const;
}

export function resetStoredValue(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Nothing to reset when storage is unavailable.
  }
}
