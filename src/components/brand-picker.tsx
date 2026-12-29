"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { won } from "@/lib/money";
import { pickerBrands, pickerFuels, pickerKinds, pickRows, type PickerRow } from "@/lib/picker";
import { origins, type Category } from "@/lib/schema";
import { ConsultButton } from "./quick-quote";

type Origin = (typeof origins)[number];

const MAX_ROWS = 6;
// One shape for every control: 10px corners, 44px or more tall. Exclusive choices are a segmented track, optional ones are outlined toggles.
const toggleClass = (on: boolean) =>
  `h-12 rounded-lg border px-4 text-sm font-semibold transition-[background-color,color,border-color,transform] duration-150 active:scale-[.97] ${on ? "border-brand-blue bg-secondary text-brand-blue" : "border-input text-brand-ink hover:border-brand-blue"}`;
const tileBase = "flex h-16 w-full items-center justify-center rounded-lg border px-2 text-center text-base font-semibold leading-tight transition-[background-color,color,border-color,transform,box-shadow] duration-150 active:scale-[.97]";

// A segmented track whose blue marker glides to the chosen segment. Equal widths keep the maths to one translate.
function Segmented<T extends string>({ label, value, options, onChange, className = "" }: {
  label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; className?: string;
}) {
  const found = options.findIndex((o) => o.value === value);
  const i = Math.max(0, found);
  return (
    <div role="group" aria-label={label} className={`relative grid h-12 rounded-lg bg-muted p-1 ${className}`} style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      <span
        aria-hidden
        className={`absolute inset-y-1 left-1 rounded-md bg-brand-blue shadow-sm transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${found < 0 ? "opacity-0" : ""}`}
        style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${i * 100}%)`, transitionTimingFunction: "var(--ease-out-expo)" }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`relative z-10 rounded-md px-3 text-sm font-semibold transition-colors duration-200 ${o.value === value ? "text-white" : "text-brand-ink hover:text-brand-blue"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// Choose, pick a model, get the quote: the three steps, with the current one filled and the finished one ticked.
function Stepper({ label, steps, current }: { label: string; steps: string[]; current: 1 | 2 }) {
  return (
    <ol aria-label={label} className="flex items-center gap-2 text-sm font-semibold">
      {steps.map((s, i) => {
        const n = i + 1, done = n < current, active = n === current;
        return (
          <li key={s} aria-current={active ? "step" : undefined} className="flex items-center gap-2">
            <span className={`inline-flex size-7 items-center justify-center rounded-full text-xs font-bold transition-colors duration-300 ${done || active ? "bg-brand-blue text-white" : "border border-input text-muted-foreground"}`}>
              {done ? <Check className="size-4" aria-hidden /> : n}
            </span>
            <span className={`hidden sm:inline ${active ? "text-brand-ink" : "text-muted-foreground"}`}>{s}</span>
            {i < steps.length - 1 && <span aria-hidden className="mx-1 hidden h-px w-8 bg-border sm:block" />}
          </li>
        );
      })}
    </ol>
  );
}

// The quick picker, in Chazm's steps: 1) what kind of car (type, origin, fuel, brand), 2) which model, 3) the quote on its page.
// Nothing is fetched: the rows come from the server once and are filtered here.
export function BrandPicker({ lang, dict, rows }: { lang: Locale; dict: Dictionary; rows: PickerRow[] }) {
  const p = dict.picker;
  const [category, setCategory] = useState<Category>("new");
  const [origin, setOrigin] = useState<Origin>("domestic");
  const [fuel, setFuel] = useState<string>();
  const [brand, setBrand] = useState<string>();
  const [kind, setKind] = useState<string>();
  const commercial = category === "commercial";
  const tiles = commercial ? pickerBrands.commercial : pickerBrands[origin];
  const fuels = commercial ? pickerFuels.commercial : pickerFuels.car;
  const pickPath = (c: Category) => { setCategory(c); setBrand(undefined); setFuel(undefined); setKind(undefined); };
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
  // A short label above its control; the groups sit side by side on one bar and wrap on narrow screens.
  const field = (label: string, control: ReactNode) => (
    <div>
      <p className="mb-2 text-sm font-bold text-brand-ink">{label}</p>
      {control}
    </div>
  );

  return (
    <section aria-labelledby="picker-title" className="rounded-xl bg-white p-5 shadow-[0_24px_48px_-24px_rgb(21_31_107/0.5)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pb-5">
        <h2 id="picker-title" className="t-h2 text-brand-ink">{p.title}</h2>
        <Stepper label={p.stepsLabel} steps={p.steps} current={chosen ? 2 : 1} />
      </div>

      <div className="flex flex-wrap items-start gap-x-8 gap-y-5 border-t border-border py-6">
        {field(p.category, (
          <div className="flex flex-wrap items-stretch gap-3">
            <Segmented
              label={p.category}
              value={category}
              options={(["new", "used"] as const).map((c) => ({ value: c as Category, label: dict.path[c] }))}
              onChange={(c) => pickPath(c)}
              className="w-full sm:w-[22rem]"
            />
            <span aria-hidden className="hidden w-px bg-border sm:block" />
            <button
              type="button"
              aria-pressed={commercial}
              onClick={() => pickPath("commercial")}
              className={`h-12 w-full rounded-lg border-2 px-5 text-sm font-bold transition-[background-color,color,transform] duration-150 active:scale-[.97] sm:w-auto ${commercial ? "border-brand-magenta bg-brand-magenta text-white" : "border-brand-magenta text-brand-magenta hover:bg-brand-magenta/10"}`}
            >
              {dict.path.commercial}
            </button>
          </div>
        ))}
        {!commercial && field(p.origin, (
          <Segmented
            label={p.origin}
            value={origin}
            options={origins.map((o) => ({ value: o, label: dict.origin[o] }))}
            onChange={(o) => { setOrigin(o); setBrand(undefined); }}
            className="w-full min-w-[14rem] sm:w-[16rem]"
          />
        ))}
        {field(p.fuel, (
          <div role="group" aria-label={p.fuel} className="flex flex-wrap gap-2">
            {fuels.map((f) => <button key={f} type="button" aria-pressed={fuel === f} onClick={() => toggle(fuel, f, setFuel)} className={toggleClass(fuel === f)}>{dict.fuel[f]}</button>)}
          </div>
        ))}
        {commercial && field(p.kind, (
          <div role="group" aria-label={p.kind} className="flex flex-wrap gap-2">
            {pickerKinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => toggle(kind, k, setKind)} className={toggleClass(kind === k)}>{dict.vehicleType[k]}</button>)}
          </div>
        ))}
      </div>

      {commercial && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-brand-cream p-4">
          <p className="max-w-xl text-sm font-semibold text-brand-ink">{p.commercialNote}</p>
          <ConsultButton kind="commercial" className="btn shrink-0">{p.consult}</ConsultButton>
        </div>
      )}
      <div className="border-t border-border pt-6">
        <p className="mb-4 text-base font-bold text-brand-ink">{p.brandPrompt}</p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          <li>
            <button type="button" aria-pressed={!brand} onClick={() => setBrand(undefined)} className={`${tileBase} ${!brand ? "border-brand-blue bg-brand-blue text-white shadow-md" : "border-border bg-white text-brand-ink hover:border-brand-blue hover:text-brand-blue"}`}>{dict.filters.all}</button>
          </li>
          {tiles.map((b) => (
            <li key={b.id}>
              <button type="button" aria-pressed={brand === b.id} onClick={() => toggle(brand, b.id, setBrand)} className={`${tileBase} ${brand === b.id ? "border-brand-blue bg-brand-blue text-white shadow-md" : "border-border bg-white text-brand-ink hover:-translate-y-0.5 hover:border-brand-blue hover:text-brand-blue hover:shadow-sm"}`}>{b[lang]}</button>
            </li>
          ))}
        </ul>
      </div>

      {chosen && (
        <div ref={results} aria-live="polite" className="animate-in fade-in slide-in-from-bottom-2 mt-8 scroll-mt-20 border-t border-border pt-6 duration-300">
          <p className="mb-4 text-base font-bold text-brand-ink">{p.models}</p>
          {found.length ? (
            <>
              <ul key={`${category}${origin}${fuel}${brand}${kind}`} className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {found.slice(0, MAX_ROWS).map((r, i) => (
                  <li key={r.id} className="rise" style={{ "--i": i } as CSSProperties}>
                    <Link href={`/${lang}/cars/${r.id}`} className="flex items-center gap-4 rounded-lg border border-border p-2.5 transition-[border-color,box-shadow] duration-150 hover:border-brand-blue hover:shadow-sm">
                      <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md bg-muted">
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
              <Link href={`/${lang}/cars?${qs}`} className="mt-5 inline-flex h-11 items-center gap-1 rounded-lg border border-input px-5 font-semibold hover:border-brand-blue hover:text-primary">{p.viewAll} ({found.length}) <ArrowUpRight className="size-4" aria-hidden /></Link>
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
