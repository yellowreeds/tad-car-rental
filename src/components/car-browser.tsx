"use client";

import { useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { carSchema, commercialSchema, feeBands, origins, type Category, type Filters } from "@/lib/schema";

const fuels = carSchema.shape.fuel.options;
const bodyTypes = carSchema.shape.bodyType.options;
const kinds = commercialSchema.shape.vehicleType.options;
const rentalSorts = ["fee-asc", "fee-desc", "year-desc", "km-asc"] as const;
const priceSorts = ["price-asc", "price-desc", "year-desc", "km-asc"] as const;

export type BrandOption = { id: string; ko: string; en: string; count: number };

const group = "min-w-0 py-4 first:pt-0 last:pb-0";
const title = "mb-2 float-left w-full text-sm font-bold text-brand-ink";

// The whole catalogue frame: sidebar filters + search + results (passed in). Filters apply as you change
// them and keep your place; the URL stays shareable and the form still works without JS.
export function CarBrowser({ lang, dict, category, values, brands, count, children }: {
  lang: Locale; dict: Dictionary; category: Category; values: Filters; brands: BrandOption[]; count: number; children: ReactNode;
}) {
  const f = dict.filters;
  const router = useRouter();
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const apply = () => {
    const qs = new URLSearchParams();
    for (const [k, v] of new FormData(form.current!)) if (typeof v === "string" && v) qs.set(k, v);
    const q = qs.toString();
    start(() => router.replace(`/${lang}/cars${q ? `?${q}` : ""}`, { scroll: false }));
  };
  const reset = () => {
    form.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((el) => {
      if (el instanceof HTMLInputElement && el.type === "hidden") return; // the category stays
      if (el instanceof HTMLInputElement && (el.type === "radio" || el.type === "checkbox")) el.checked = el.type === "radio" && el.value === "";
      else el.value = "";
    });
    apply();
  };

  const radioRow = (name: string, value: string, label: string, current?: string | number, n?: number) => (
    <label key={value} className="flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-3 text-sm hover:bg-muted has-checked:bg-secondary has-checked:font-semibold has-checked:text-primary">
      <span className="flex items-center gap-2">
        <input type="radio" name={name} value={value} defaultChecked={(current?.toString() ?? "") === value} className="size-4 accent-brand-blue" />
        {label}
      </span>
      {n !== undefined && <span className="tnum text-xs text-muted-foreground">{n}</span>}
    </label>
  );
  const chip = (name: string, value: string, label: string, current?: string) => (
    <label key={value} className="cursor-pointer">
      <input type="radio" name={name} value={value} defaultChecked={current === value} className="peer sr-only" />
      <span className="block rounded border border-input px-3 py-3 text-sm peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:font-semibold peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-brand-sky hover:border-brand-blue">
        {label}
      </span>
    </label>
  );
  const active = Object.entries(values).some(([k, v]) => k !== "category" && v !== undefined);
  const hasBody = category !== "commercial"; // a truck has no body type or fuel choice
  const hasStatus = category !== "new"; // a new-car model has no availability

  return (
    <form
      ref={form}
      action={`/${lang}/cars`}
      data-pending={pending ? "" : undefined}
      onChange={(e) => {
        clearTimeout(timer.current);
        // A brand belongs to one origin: switching origin clears the brand.
        if (e.target instanceof HTMLInputElement && e.target.name === "origin")
          form.current?.querySelectorAll<HTMLInputElement>('input[name="brand"]').forEach((i) => (i.checked = i.value === ""));
        if (e.target instanceof HTMLInputElement && e.target.type === "search") timer.current = setTimeout(apply, 250);
        else apply();
      }}
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
      className="grid items-start gap-6 lg:grid-cols-[16.5rem_1fr] lg:gap-8"
    >
      <input type="hidden" name="category" value={category} />
      <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-input font-semibold lg:hidden"
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          {f.show}
        </button>
        <div className={`${open ? "block" : "hidden"} mt-3 divide-y divide-border rounded-lg border border-border bg-card p-5 lg:mt-0 lg:block`}>
          <fieldset className={group}>
            <legend className={title}>{f.brand}</legend>
            <div className="clear-both">{radioRow("brand", "", f.all, values.brand)}</div>
            {brands.map((b) => radioRow("brand", b.id, b[lang], values.brand, b.count))}
          </fieldset>
          {hasBody && <fieldset className={group}>
            <legend className={title}>{f.origin}</legend>
            <div className="clear-both flex flex-wrap gap-1.5">
              {chip("origin", "", f.all, values.origin ?? "")}
              {origins.map((o) => chip("origin", o, dict.origin[o], values.origin))}
            </div>
          </fieldset>}
          {!hasBody && <fieldset className={group}>
            <legend className={title}>{f.kind}</legend>
            <div className="clear-both flex flex-wrap gap-1.5">
              {chip("vehicleType", "", f.all, values.vehicleType ?? "")}
              {kinds.map((o) => chip("vehicleType", o, dict.vehicleType[o], values.vehicleType))}
            </div>
          </fieldset>}
          {hasBody && <fieldset className={group}>
            <legend className={title}>{f.bodyType}</legend>
            <div className="clear-both flex flex-wrap gap-1.5">
              {chip("bodyType", "", f.all, values.bodyType ?? "")}
              {bodyTypes.filter((o) => o !== "truck").map((o) => chip("bodyType", o, dict.bodyType[o], values.bodyType))}
            </div>
          </fieldset>}
          {hasBody && <fieldset className={group}>
            <legend className={title}>{f.fuel}</legend>
            <div className="clear-both flex flex-wrap gap-1.5">
              {chip("fuel", "", f.all, values.fuel ?? "")}
              {fuels.map((o) => chip("fuel", o, dict.fuel[o], values.fuel))}
            </div>
          </fieldset>}
          {category !== "commercial" && <fieldset className={group}>
            <legend className={title}>{f.maxFee}</legend>
            <div className="clear-both">{radioRow("maxFee", "", f.all, values.maxFee)}</div>
            {feeBands.map((b) => radioRow("maxFee", b, dict.maxFee[b], values.maxFee))}
          </fieldset>}
          {hasStatus && <fieldset className={group}>
            <legend className={title}>{category === "commercial" ? f.statusCommercial : f.status}</legend>
            <label className="clear-both flex cursor-pointer items-center gap-2 rounded px-2 py-3 text-sm hover:bg-muted">
              <input type="checkbox" name="status" value="available" defaultChecked={values.status === "available"} className="size-4 accent-brand-blue" />
              {category === "commercial" ? f.availableOnlyCommercial : f.availableOnly}
            </label>
          </fieldset>}
          {active && (
            <button type="button" onClick={reset} className="mt-4 h-11 w-full rounded-md border border-input text-sm font-semibold hover:border-brand-blue hover:text-primary">
              {f.reset}
            </button>
          )}
          <noscript><button type="submit" className="btn w-full">{f.apply}</button></noscript>
        </div>
      </aside>

      <div className="min-w-0">
        <label className="relative block">
          <span className="sr-only">{f.search}</span>
          <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary" aria-hidden />
          <input
            name="q"
            type="search"
            defaultValue={values.q}
            placeholder={f.searchPlaceholder}
            className="h-12 w-full rounded-lg border border-input bg-card pl-12 pr-4 text-base placeholder:text-muted-foreground hover:border-brand-blue focus:border-brand-blue"
          />
        </label>
        <div className="mb-4 mt-5 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold">{dict.results.count.replace("{count}", String(count))}</p>
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">{f.sort}</span>
            <select name="sort" defaultValue={values.sort ?? ""} className="h-11 rounded-md border border-input bg-card px-3 text-sm font-medium hover:border-brand-blue">
              <option value="">{f.sortDefault}</option>
              {(category === "commercial" ? priceSorts : rentalSorts).filter((o) => o !== "km-asc" || category !== "new").map((o) => (
                <option key={o} value={o}>{dict.sort[o]}</option>
              ))}
            </select>
          </label>
        </div>
        {children}
      </div>
    </form>
  );
}
