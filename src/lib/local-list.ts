"use client";

import { useMemo, useSyncExternalStore } from "react";

// Small lists of car ids kept in this browser (recently viewed, saved). Treated as untrusted: only ids are read back.
const EVENT = "tad:lists";
const read = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
};
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
};

export function useList(key: string): string[] {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  return useMemo(() => {
    try {
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
    } catch {
      return [];
    }
  }, [raw]);
}

export function writeList(key: string, list: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* private mode: the lists just do not persist */
  }
  window.dispatchEvent(new Event(EVENT));
}

export const SAVED = "tad:saved";
export const RECENT = "tad:recent";
