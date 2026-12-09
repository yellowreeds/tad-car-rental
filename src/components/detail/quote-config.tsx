"use client";

import { won } from "@/lib/money";
import { useState, type ReactNode } from "react";
import { fill } from "@/i18n/dictionaries";
import {
  ageOptions, clampKm, deductibleOptions, kmOptions, liabilityOptions, maintenanceOptions, pctOptions, productOptions, quote,
  regionOptions, termOptions,
} from "@/lib/quote";
import { ChoiceGroup } from "./choice-group";
import { useQuote } from "./quote-context";

function Row({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-3 border-t border-border py-6 first:border-0 first:pt-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6 ${className}`}>
      <h3 className="font-bold text-brand-ink">{title}</h3>
      <div className="min-w-0 space-y-3">{children}</div>
    </div>
  );
}
const Note = ({ children }: { children: ReactNode }) => <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>;
const Bullets = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5 text-sm text-brand-ink/85">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

// Amazoncar's label-left condition rows. Every control updates the same quote the sticky panel shows.
export function QuoteConfig() {
  const { item, lang, dict, terms, input, set } = useQuote();
  const q = dict.quote;
  const c = q.config;
  const [own, setOwn] = useState(!(kmOptions as readonly number[]).includes(input.yearlyKm));
  const [ownText, setOwnText] = useState(String(input.yearlyKm));
  const money = (v: number) => won(v, lang);
  const t = (l: { ko: string; en: string }) => l[lang];
  const fee = (patch: Partial<typeof input>) => quote(item, { ...input, ...patch }).monthlyKrw;
  const pctOpts = pctOptions.map((p) => ({ value: p, label: `${p}%`, sub: p ? money(Math.round((item.priceNewKrw * p) / 100 / 1000) * 1000) : undefined }));
  const commitOwn = () => {
    const km = clampKm(Number(ownText));
    setOwnText(String(km));
    set({ yearlyKm: km });
  };
  return (
    <div>
      <Row title={c.product} className="lg:hidden">
        <ChoiceGroup name="cfg-product" legend={c.product} value={input.product} onChange={(product) => set({ product })} className="grid-cols-2"
          options={productOptions.map((p) => ({ value: p, label: q.product[p] }))} />
      </Row>
      <Row title={c.term} className="lg:hidden">
        <ChoiceGroup name="cfg-term" legend={c.term} value={input.termMonths} onChange={(termMonths) => set({ termMonths })} className="grid-cols-3"
          options={termOptions.map((m) => ({ value: m, label: fill(q.months, { n: m }) }))} />
      </Row>

      <Row title={c.maintenance}>
        <Note>{c.services}</Note>
        <Bullets items={terms.services.map(t)} />
        <ChoiceGroup name="cfg-maint" legend={c.maintenance} value={input.maintenance} onChange={(maintenance) => set({ maintenance })} className="grid-cols-3"
          options={maintenanceOptions.map((m) => ({ value: m, label: q.maintenanceLabel[m], sub: m === "none" ? undefined : `+${money(fee({ maintenance: m }) - fee({ maintenance: "none" }))}` }))} />
        <Note>{t(terms.maintenance[input.maintenance])}</Note>
      </Row>

      <Row title={c.purchaseOption}>
        <p className="font-semibold">{terms.purchaseOption.available ? c.purchaseYes : "—"}</p>
        <Note>{t(terms.purchaseOption.note)}</Note>
      </Row>

      <Row title={c.mileage}>
        <ChoiceGroup<number | "own"> name="cfg-km" legend={c.mileage} className="grid-cols-2 sm:grid-cols-4"
          value={own ? "own" : input.yearlyKm}
          onChange={(v) => {
            if (v === "own") setOwn(true);
            else { setOwn(false); set({ yearlyKm: v }); }
          }}
          options={[...kmOptions.map((k) => ({ value: k as number | "own", label: `${k.toLocaleString(lang)}km` })), { value: "own" as const, label: c.mileageOwn }]} />
        {own && (
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">{c.mileageOwn}</span>
            <input type="number" inputMode="numeric" min={10000} max={50000} step={1000} value={ownText}
              onChange={(e) => setOwnText(e.target.value)} onBlur={commitOwn} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), commitOwn())}
              className="h-11 w-40 rounded-md border border-input bg-card px-3 text-base" />
            km
          </label>
        )}
        <Bullets items={c.mileageNotes} />
      </Row>

      <Row title={c.deposit}>
        <ChoiceGroup name="cfg-deposit" legend={c.deposit} value={input.depositPct} onChange={(depositPct) => set({ depositPct })} className="grid-cols-2 sm:grid-cols-4" options={pctOpts} />
        <Note>{c.depositNote}</Note>
      </Row>
      <Row title={c.prepay}>
        <ChoiceGroup name="cfg-prepay" legend={c.prepay} value={input.prepayPct} onChange={(prepayPct) => set({ prepayPct })} className="grid-cols-2 sm:grid-cols-4" options={pctOpts} />
        <Note>{c.prepayNote}</Note>
      </Row>

      <Row title={c.age}>
        <ChoiceGroup name="cfg-age" legend={c.age} value={input.driverAge} onChange={(driverAge) => set({ driverAge })} className="grid-cols-2 sm:grid-cols-4"
          options={ageOptions.map((a) => ({ value: a, label: fill(c.ageFrom, { n: a }) }))} />
      </Row>
      <Row title={c.liability}>
        <ChoiceGroup name="cfg-liability" legend={c.liability} value={input.liabilityEok} onChange={(liabilityEok) => set({ liabilityEok })} className="grid-cols-2 sm:grid-cols-4"
          options={liabilityOptions.map((l) => ({ value: l, label: fill(c.liabilityValue, { n: l }) }))} />
      </Row>
      <Row title={c.deductible}>
        <ChoiceGroup name="cfg-deductible" legend={c.deductible} value={input.deductibleMan} onChange={(deductibleMan) => set({ deductibleMan })} className="grid-cols-2 sm:grid-cols-4"
          options={deductibleOptions.map((d) => ({ value: d, label: fill(c.deductibleValue, { n: d }) }))} />
        <Note>{c.insuranceTitle}</Note>
        <Bullets items={terms.insurance.map(t)} />
      </Row>

      <Row title={c.accessories}><Bullets items={terms.accessories.map(t)} /></Row>

      <Row title={c.region}>
        <ChoiceGroup name="cfg-region" legend={c.region} value={input.region} onChange={(region) => set({ region })} className="grid-cols-2 sm:grid-cols-4"
          options={regionOptions.map((r) => ({ value: r, label: q.regions[r] }))} />
      </Row>

      <Row title={c.documents}>
        <details className="rounded-md border border-border">
          <summary className="cursor-pointer px-4 py-3 font-semibold">{c.documents}</summary>
          <div className="grid gap-4 border-t border-border p-4 sm:grid-cols-2">
            <div><p className="mb-1 font-bold">{c.docIndividual}</p><Bullets items={terms.documents.individual.map(t)} /></div>
            <div><p className="mb-1 font-bold">{c.docBusiness}</p><Bullets items={terms.documents.business.map(t)} /></div>
          </div>
        </details>
      </Row>

      {terms.placeholder && <p className="rounded-md bg-muted px-4 py-3 text-sm text-muted-foreground">{c.placeholder}</p>}
    </div>
  );
}
