"use client";

import { useState } from "react";
import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { pickerBrands } from "@/lib/picker";
import { categories, origins, type Category } from "@/lib/schema";

type Origin = (typeof origins)[number];

const tile =
  "flex min-h-14 items-center justify-center rounded-lg bg-muted px-3 text-center text-[15px] font-semibold text-brand-ink transition-colors hover:bg-secondary hover:text-primary";

// The quick picker: choose a category, then domestic or imported, then a brand tile. Every tile is a plain link
// into the filtered catalogue; nothing here is fetched.
export function BrandPicker({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = dict.picker;
  const [category, setCategory] = useState<Category>("used");
  const [origin, setOrigin] = useState<Origin>("domestic");
  const commercial = category === "commercial";
  const tiles = commercial ? pickerBrands.commercial : pickerBrands[origin];

  const href = (brand?: string) => {
    const qs = new URLSearchParams({ category });
    if (!commercial) qs.set("origin", origin);
    if (brand) qs.set("brand", brand);
    return `/${lang}/cars?${qs}`;
  };
  const toggle = (on: boolean) =>
    `h-11 rounded-md px-5 font-semibold transition-colors ${on ? "bg-brand-blue text-white" : "text-brand-ink hover:bg-muted"}`;

  return (
    <section aria-labelledby="picker-title" className="rounded-xl bg-white p-5 shadow-[0_24px_48px_-24px_rgb(21_31_107/0.5)] sm:p-8">
      <h2 id="picker-title" className="text-xl font-extrabold tracking-tight text-brand-ink [text-wrap:balance] sm:text-2xl">{p.title}</h2>

      <div role="group" aria-label={p.category} className="mt-5 inline-flex gap-1 rounded-lg border border-border p-1">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={toggle(c === category)}>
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
              onClick={() => setOrigin(o)}
              className={`-mb-px h-12 flex-1 border-b-2 px-4 font-semibold transition-colors sm:max-w-56 ${o === origin ? "border-brand-blue text-brand-ink" : "border-transparent text-muted-foreground hover:text-brand-ink"}`}
            >
              {dict.origin[o]}
            </button>
          ))}
        </div>
      )}

      <p className="mb-3 mt-6 text-sm font-bold text-brand-ink">{p.brandPrompt}</p>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        <li><Link href={href()} className={`${tile} h-full bg-secondary text-brand-deep`}>{dict.filters.all}</Link></li>
        {tiles.map((b) => (
          <li key={b.id}><Link href={href(b.id)} className={`${tile} h-full`}>{b[lang]}</Link></li>
        ))}
        {origin === "domestic" && !commercial && (
          <li><Link href={`/${lang}/cars?category=commercial`} className={`${tile} h-full`}>{p.commercialTile}</Link></li>
        )}
      </ul>
    </section>
  );
}
