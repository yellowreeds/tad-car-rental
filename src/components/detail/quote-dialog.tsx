"use client";

import { useEffect, useRef } from "react";
import { fill } from "@/i18n/dictionaries";
import { useQuote } from "./quote-context";

// "Check quote": the full price breakdown for the chosen conditions, printable as a quote sheet.
export function QuoteDialog() {
  const { car, lang, dict, input, result, open, setOpen } = useQuote();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const q = dict.quote;
  const won = (v: number) => `₩${v.toLocaleString(lang)}`;
  const rows: [string, string][] = [
    [q.summary.price, won(car.priceNewKrw)],
    [q.summary.product, q.product[input.product]],
    [q.summary.term, fill(q.months, { n: input.termMonths })],
    [q.summary.km, `${input.yearlyKm.toLocaleString(lang)}km`],
    [q.summary.region, q.regions[input.region]],
    [q.deposit, won(result.depositKrw)],
    [q.prepayment, won(result.prepaymentKrw)],
    [q.buyout, won(result.buyoutKrw)],
  ];
  return (
    <dialog
      ref={ref}
      onClose={() => setOpen(false)}
      onClick={(e) => e.target === ref.current && setOpen(false)}
      aria-labelledby="quote-title"
      className="printable m-auto w-[min(34rem,calc(100vw-2rem))] rounded-lg border-0 bg-card p-0 text-brand-ink backdrop:bg-black/50"
    >
      <div className="p-6">
        <h2 id="quote-title" className="text-xl font-extrabold tracking-tight">{q.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{q.summary.car}: {car.brand[lang]} {car.model[lang]} {car.trim[lang]} · {car.plate}</p>
        <dl className="tnum mt-5 divide-y divide-border border-y border-border">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-2.5 text-sm"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
          ))}
        </dl>
        <div className="tnum mt-4 flex items-baseline justify-between rounded-md bg-muted px-4 py-3">
          <span className="font-bold">{q.monthly}</span>
          <span className="text-2xl font-extrabold text-primary">{won(result.monthlyKrw)}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{q.vat}</p>
        <p className="text-xs text-muted-foreground">{q.estimate}</p>
        <div className="no-print mt-5 flex flex-wrap gap-2">
          <a href="tel:15226373" className="btn">{dict.cta.consult}</a>
          <button type="button" onClick={() => window.print()} className="h-11 rounded-md border border-input px-4 font-semibold hover:border-brand-blue">{q.print}</button>
          <button type="button" onClick={() => setOpen(false)} className="h-11 rounded-md px-4 font-semibold text-muted-foreground hover:text-primary">{q.close}</button>
        </div>
      </div>
    </dialog>
  );
}
