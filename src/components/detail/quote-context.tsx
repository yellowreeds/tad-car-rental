"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { defaultInput, quote, type Quotable, type QuoteInput } from "@/lib/quote";
import type { Terms } from "@/lib/schema";

type Ctx = {
  item: Quotable; title: string; lang: Locale; dict: Dictionary; terms: Terms;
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
// `item` may change (a new trim is picked); the chosen conditions stay. `title` names the quoted car in the summary.
export function QuoteProvider({ item, title, lang, dict, terms, children }: { item: Quotable; title: string; lang: Locale; dict: Dictionary; terms: Terms; children: ReactNode }) {
  const [input, setInput] = useState(() => defaultInput(item));
  const [open, setOpen] = useState(false);
  const result = useMemo(() => quote(item, input), [item, input]);
  const value = { item, title, lang, dict, terms, input, set: (p: Partial<QuoteInput>) => setInput((s) => ({ ...s, ...p })), result, open, setOpen };
  return (
    <QuoteCtx.Provider value={value}>
      {children}
    </QuoteCtx.Provider>
  );
}
