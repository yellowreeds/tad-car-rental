"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { fill } from "@/i18n/dictionaries";
import { currency } from "@/lib/money";
import type { NewModel, Terms } from "@/lib/schema";
import { AnimatedNumber } from "../animated-number";
import { QuoteProvider } from "./quote-context";

const TrimCtx = createContext<{ trim: NewModel["trims"][number]; setId: (id: string) => void } | null>(null);
const useTrim = () => {
  const c = useContext(TrimCtx);
  if (!c) throw new Error("needs <ModelQuoteProvider>");
  return c;
};

// A new-car model is quoted per trim: picking a trim re-prices the page but keeps the chosen conditions (term, mileage, ...).
export function ModelQuoteProvider({ model, lang, dict, terms, children }: { model: NewModel; lang: Locale; dict: Dictionary; terms: Terms; children: ReactNode }) {
  const [id, setId] = useState(model.trims[0].id);
  const trim = model.trims.find((t) => t.id === id) ?? model.trims[0];
  // TAD delivers from Busan; the region row stays editable.
  const item = useMemo(() => ({ priceNewKrw: trim.priceNewKrw, monthlyFeeKrw: trim.monthlyFeeKrw, year: model.year, region: "busan" as const }), [trim, model.year]);
  return (
    <TrimCtx.Provider value={{ trim, setId }}>
      <QuoteProvider item={item} title={`${model.brand[lang]} ${model.model[lang]} ${trim.name[lang]}`} lang={lang} dict={dict} terms={terms}>
        {children}
      </QuoteProvider>
    </TrimCtx.Provider>
  );
}

export function TrimSelect({ trims, lang, label }: { trims: NewModel["trims"]; lang: Locale; label: string }) {
  const { trim, setId } = useTrim();
  return (
    <label className="mt-3 flex items-center gap-3 text-sm font-semibold text-brand-ink">
      {label}
      <select name="trim" value={trim.id} onChange={(e) => setId(e.target.value)} className="h-11 min-w-48 rounded-md border border-input bg-card px-3 font-medium hover:border-brand-blue">
        {trims.map((t) => <option key={t.id} value={t.id}>{t.name[lang]}</option>)}
      </select>
    </label>
  );
}

// The fee for the picked trim under the default conditions, as in the fleet-car header.
export function TrimFee({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { trim } = useTrim();
  return (
    <p className="tnum text-right">
      <span className="block text-xs text-muted-foreground">{fill(dict.detail.model.listedFee, { trim: trim.name[lang] })}</span>
      <span className="text-sm font-semibold">{dict.card.perMonth} </span>
      <span className="text-sm font-semibold">{currency(lang).before}</span>
      <span className="text-3xl font-extrabold tracking-tight text-primary"><AnimatedNumber value={trim.monthlyFeeKrw} format={(v) => v.toLocaleString(lang)} /></span>
      <span className="text-sm font-semibold">{currency(lang).after}</span>
    </p>
  );
}
