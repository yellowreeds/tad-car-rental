"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { won } from "@/lib/money";
import { pickerBrands, pickerFuels, pickerKinds, pickRows, type PickerRow } from "@/lib/picker";
import { categories, origins, type Category } from "@/lib/schema";

type Origin = (typeof origins)[number];

const MAX_ROWS = 6;
const tile = "flex min-h-14 w-full items-center justify-center rounded-lg px-3 text-center text-base font-semibold transition-[background-color,color,transform] duration-150 active:scale-[.97]";
const chip = (on: boolean) =>
  `h-11 rounded-full border px-4 text-sm font-semibold transition-[background-color,color,border-color,transform] duration-150 active:scale-[.97] ${on ? "border-brand-blue bg-brand-blue text-white" : "border-input text-brand-ink hover:border-brand-blue"}`;
const step = "mr-2 inline-flex size-6 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white";

// The quick picker, in Chazm's steps: 1) what kind of car (type, origin, fuel, brand), 2) which model, 3) the quote on its page.
// Nothing is fetched: the rows come from the server once and are filtered here.
export function BrandPicker({ lang, dict, rows }: { lang: Locale; dict: Dictionary; rows: PickerRow[] }) {
  const p = dict.picker;
  const [category, setCategory] = useState<Category>("used");
  const [origin, setOrigin] = useState<Origin>("domestic");
  const [fuel, setFuel] = useState<string>();
  const [brand, setBrand] = useState<string>();
  const [kind, setKind] = useState<string>();
  const commercial = category === "commercial";
  const tiles = commercial ? pickerBrands.commercial : pickerBrands[origin];
  const fuels = commercial ? pickerFuels.commercial : pickerFuels.car;
  const toggle = <T,>(cur: T | undefined, v: T, set: (v: T | undefined) => void) => set(cur === v ? undefined : v);

  const found = pickRows(rows, { category, origin, fuel, brand, kind });
  const chosen = Boolean(brand || fuel || kind);
  // On a phone the results open below the screen: bring them up, but only when they would otherwise be missed.
  const results = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = results.current;
    if (!chosen || !el || el.getBoundingClientRect().top < innerHeight * 0.6) return;
    el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }, [chosen, category, origin, fuel, brand, kind]);
  const qs = new URLSearchParams({ category });
  if (!commercial) qs.set("origin", origin);
  if (brand) qs.set("brand", brand);
  if (fuel) qs.set("fuel", fuel);
  if (kind) qs.set("vehicleType", kind);

  const price = (r: PickerRow) =>
    r.fee !== undefined ? `${dict.card.perMonth} ${won(r.fee, lang)}${r.category === "new" ? ` ${dict.card.from}` : ""}` : r.salePrice !== undefined ? `${dict.card.salePrice} ${won(r.salePrice, lang)}` : "";
  const group = (label: string, children: React.ReactNode) => (
    <div role="group" aria-label={label} className="mt-5 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-bold text-brand-ink">{label}</span>
      {children}
    </div>
  );

  return (
    <section aria-labelledby="picker-title" className="rounded-xl bg-white p-5 shadow-[0_24px_48px_-24px_rgb(21_31_107/0.5)] sm:p-8">
      <h2 id="picker-title" className="t-h2 text-brand-ink">{p.title}</h2>

      <div role="group" aria-label={p.category} className="mt-5 inline-flex gap-1 rounded-lg border border-border p-1">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => { setCategory(c); setBrand(undefined); setFuel(undefined); setKind(undefined); }}
            className={`h-11 rounded-md px-5 font-semibold transition-colors ${c === category ? "bg-brand-blue text-white" : "text-brand-ink hover:bg-muted"}`}
          >
            {dict.category[c]}
          </button>
        ))}
      </div>

      {!commercial && (
        <div role="group" aria-label={p.origin} className="mt-5 flex border-b border-border">
          {origins.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={o === origin}
              onClick={() => { setOrigin(o); setBrand(undefined); }}
              className={`-mb-px h-12 flex-1 border-b-2 px-4 font-semibold transition-colors sm:max-w-56 ${o === origin ? "border-brand-blue text-brand-ink" : "border-transparent text-muted-foreground hover:text-brand-ink"}`}
            >
              {dict.origin[o]}
            </button>
          ))}
        </div>
      )}

      {group(p.fuel, fuels.map((f) => <button key={f} type="button" aria-pressed={fuel === f} onClick={() => toggle(fuel, f, setFuel)} className={chip(fuel === f)}>{dict.fuel[f]}</button>))}
      {commercial && group(p.kind, pickerKinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => toggle(kind, k, setKind)} className={chip(kind === k)}>{dict.vehicleType[k]}</button>))}

      <p className="mb-3 mt-6 text-sm font-bold text-brand-ink"><span className={step}>1</span>{p.brandPrompt}</p>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        <li><button type="button" aria-pressed={!brand} onClick={() => setBrand(undefined)} className={`${tile} ${!brand ? "bg-brand-blue text-white" : "bg-secondary text-brand-deep hover:bg-secondary/70"}`}>{dict.filters.all}</button></li>
        {tiles.map((b) => (
          <li key={b.id}>
            <button type="button" aria-pressed={brand === b.id} onClick={() => toggle(brand, b.id, setBrand)} className={`${tile} ${brand === b.id ? "bg-brand-blue text-white" : "bg-muted text-brand-ink hover:bg-secondary hover:text-primary"}`}>{b[lang]}</button>
          </li>
        ))}
        {origin === "domestic" && !commercial && (
          <li><Link href={`/${lang}/cars?category=commercial`} className={`${tile} bg-muted text-brand-ink hover:bg-secondary hover:text-primary`}>{p.commercialTile}</Link></li>
        )}
      </ul>

      {chosen && (
        <div ref={results} aria-live="polite" className="animate-in fade-in slide-in-from-bottom-2 mt-8 scroll-mt-20 border-t border-border pt-6 duration-300">
          <p className="mb-3 text-sm font-bold text-brand-ink"><span className={step}>2</span>{p.models}</p>
          {found.length ? (
            <>
              <ul key={`${category}${origin}${fuel}${brand}${kind}`} className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
                {found.slice(0, MAX_ROWS).map((r, i) => (
                  <li key={r.id} className="rise" style={{ "--i": i } as CSSProperties}>
                    <Link href={`/${lang}/cars/${r.id}`} className="flex items-center gap-3 rounded-lg border border-border p-2 transition-colors hover:border-brand-blue">
                      <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded bg-muted">
                        {r.photo && <Image src={r.photo} alt="" fill sizes="96px" className="object-cover" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs text-muted-foreground">{r.brand[lang]} · {r.year}</span>
                        <span className="block truncate font-bold text-brand-ink">{r.model[lang]}</span>
                        <span className="tnum block truncate text-sm font-semibold text-primary">{price(r)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/${lang}/cars?${qs}`} className="mt-4 inline-flex h-11 items-center rounded-md border border-input px-5 font-semibold hover:border-brand-blue hover:text-primary">{p.viewAll} ({found.length}) ›</Link>
            </>
          ) : (
            <p className="rounded-lg border border-dashed border-input p-6 text-sm text-muted-foreground">
              {p.none} <a href="tel:15226373" className="tnum font-bold text-primary underline">1522-6373</a>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
