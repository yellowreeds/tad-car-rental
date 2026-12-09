"use client";

import { fill } from "@/i18n/dictionaries";
import { won } from "@/lib/money";
import { AnimatedNumber } from "../animated-number";
import { productOptions, quote, termOptions } from "@/lib/quote";
import { ChoiceGroup } from "./choice-group";
import { useQuote } from "./quote-context";


// Amazoncar's sticky right-hand panel: rent/lease, the fee for every period, and "check quote".
export function QuotePanel() {
  const { item, lang, dict, input, set, result, setOpen } = useQuote();
  const q = dict.quote;
  return (
    <div className="rounded-lg border border-border bg-card">
      <a href="tel:15226373" className="flex items-center justify-between border-b border-border px-5 py-4 font-bold text-primary hover:bg-secondary">
        {dict.cta.consult}<span aria-hidden>›</span>
      </a>
      <div className="space-y-5 p-5">
        <ChoiceGroup name="panel-product" legend={q.config.product} value={input.product} onChange={(product) => set({ product })} className="grid-cols-2"
          options={productOptions.map((p) => ({ value: p, label: q.product[p] }))} />
        <div>
          <h2 className="mb-2 font-bold text-brand-ink">{q.chooseTerm}</h2>
          <fieldset>
            <legend className="sr-only">{q.config.term}</legend>
            <ul className="space-y-1.5">
              {termOptions.map((t) => (
                <li key={t}>
                  <label className="cursor-pointer">
                    <input type="radio" name="panel-term" checked={input.termMonths === t} onChange={() => set({ termMonths: t })} className="peer sr-only" />
                    <span className="tnum flex items-center justify-between rounded-md border border-input px-4 py-3 transition-colors hover:border-brand-blue peer-checked:border-brand-blue peer-checked:bg-secondary peer-checked:font-bold peer-checked:[&>span:last-child]:text-primary peer-focus-visible:outline-3 peer-focus-visible:outline-brand-sky">
                      <span>{fill(q.months, { n: t })}</span>
                      <AnimatedNumber value={quote(item, { ...input, termMonths: t }).monthlyKrw} format={(v) => won(v, lang)} />
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>
          <p className="mt-2 text-right text-xs text-muted-foreground">{q.vat}</p>
        </div>
        {(result.prepaymentKrw > 0 || result.depositKrw > 0) && (
          <dl className="tnum space-y-1 rounded-md bg-muted px-4 py-3 text-sm">
            {result.prepaymentKrw > 0 && <div className="flex justify-between"><dt>{q.prepayment}</dt><dd className="font-semibold">{won(result.prepaymentKrw, lang)}</dd></div>}
            {result.depositKrw > 0 && <div className="flex justify-between"><dt>{q.deposit}</dt><dd className="font-semibold">{won(result.depositKrw, lang)}</dd></div>}
          </dl>
        )}
        <button type="button" onClick={() => setOpen(true)} className="btn w-full !h-12">{q.check}</button>
        <p className="text-xs leading-relaxed text-muted-foreground">{q.estimate}</p>
      </div>
    </div>
  );
}

// Phones have no side panel, so the fee and the same button sit in a bar at the bottom.
export function MobileQuoteBar() {
  const { lang, dict, result, setOpen } = useQuote();
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card px-4 py-3 lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <p className="tnum text-lg font-extrabold text-primary">{dict.card.perMonth} <AnimatedNumber value={result.monthlyKrw} format={(v) => won(v, lang)} /></p>
        <button type="button" onClick={() => setOpen(true)} className="btn !h-11">{dict.quote.check}</button>
      </div>
    </div>
  );
}
