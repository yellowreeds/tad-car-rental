import en from "./en.json";
import ko from "./ko.json";

const dictionaries = { en, ko };

export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
export type Dictionary = typeof en;

export const hasLocale = (l: string): l is Locale => l in dictionaries;
export const getDictionary = (l: Locale): Dictionary => dictionaries[l];
export const fill = (t: string, v: Record<string, string | number>) =>
  t.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
