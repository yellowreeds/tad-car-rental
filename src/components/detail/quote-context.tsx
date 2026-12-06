"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { defaultInput, quote, type QuoteInput } from "@/lib/quote";
import type { Car, Terms } from "@/lib/schema";

type Ctx = {
  car: Car; lang: Locale; dict: Dictionary; terms: Terms;
  input: QuoteInput; set: (patch: Partial<QuoteInput>) => void;
  result: ReturnType<typeof quote>; open: boolean; setOpen: (v: boolean) => void;
};
const QuoteCtx = createContext<Ctx | null>(null);

export function useQuote() {
  const c = useContext(QuoteCtx);
  if (!c) throw new Error("useQuote needs <QuoteProvider>");
  return c;
}

// One quote state for the whole page: the sticky panel, the condition rows and the summary dialog all read it.
export function QuoteProvider({ car, lang, dict, terms, children }: { car: Car; lang: Locale; dict: Dictionary; terms: Terms; children: ReactNode }) {
  const [input, setInput] = useState(() => defaultInput(car));
  const [open, setOpen] = useState(false);
  const result = useMemo(() => quote(car, input), [car, input]);
  const value = { car, lang, dict, terms, input, set: (p: Partial<QuoteInput>) => setInput((s) => ({ ...s, ...p })), result, open, setOpen };
  return (
    <QuoteCtx.Provider value={value}>
      {children}
    </QuoteCtx.Provider>
  );
}
