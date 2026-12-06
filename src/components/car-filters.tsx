"use client";

import { useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { carSchema, feeBands, type Filters } from "@/lib/schema";

const fuels = carSchema.shape.fuel.options;
const bodyTypes = carSchema.shape.bodyType.options;
const sorts = ["fee-asc", "fee-desc", "year-desc", "km-asc"] as const;

const field =
  "h-12 w-full rounded-2xl border border-transparent bg-[#f1ede2] px-4 text-base text-brand-ink placeholder:text-brand-ink/60 transition-colors hover:bg-[#ebe6d9] focus:bg-white focus:border-primary";

// Filters apply as you change them and keep your place; the URL stays shareable and it works without JS.
export function CarFilters({ lang, dict, values }: { lang: Locale; dict: Dictionary; values: Filters }) {
  const f = dict.filters;
  const router = useRouter();
  const [pending, start] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const apply = () => {
    const qs = new URLSearchParams();
    for (const [k, v] of new FormData(form.current!)) if (typeof v === "string" && v) qs.set(k, v);
    const q = qs.toString();
    start(() => router.replace(`/${lang}${q ? `?${q}` : ""}`, { scroll: false }));
  };
  const reset = () => {
    form.current?.reset();
    form.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((el) => (el.value = ""));
    apply();
  };

  const select = (name: string, label: string, options: readonly string[], labels: Record<string, string>, current?: string | number) => (
    <label className="block text-sm">
      <span className="mb-1.5 block font-semibold text-brand-ink">{label}</span>
      <select name={name} defaultValue={current?.toString() ?? ""} className={field}>
        <option value="">{f.all}</option>
        {options.map((o) => (
          <option key={o} value={o}>{labels[o]}</option>
        ))}
      </select>
    </label>
  );
  const active = Object.values(values).some((v) => v !== undefined);
  return (
    <form
      ref={form}
      action={`/${lang}#cars`}
      data-pending={pending ? "" : undefined}
      onChange={(e) => {
        clearTimeout(timer.current);
        if (e.target instanceof HTMLInputElement) timer.current = setTimeout(apply, 250);
        else apply();
      }}
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
      className="space-y-5 rounded-[28px] bg-card p-5 shadow-[0_1px_2px_rgb(18_22_58/0.05),0_24px_48px_-28px_rgb(18_22_58/0.3)] sm:p-7"
    >
      <label className="relative block">
        <span className="sr-only">{f.search}</span>
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary" aria-hidden />
        <input name="q" type="search" defaultValue={values.q} placeholder={f.searchPlaceholder} className={`${field} pl-12`} />
      </label>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {select("fuel", f.fuel, fuels, dict.fuel, values.fuel)}
        {select("bodyType", f.bodyType, bodyTypes, dict.bodyType, values.bodyType)}
        {select("maxFee", f.maxFee, feeBands, dict.maxFee, values.maxFee)}
        {select("sort", f.sort, sorts, dict.sort, values.sort)}
      </div>
      <noscript><button type="submit" className="btn">{f.apply}</button></noscript>
      {active && (
        <button type="button" onClick={reset} className="link-arrow !text-brand-ink/70 hover:!text-primary">{f.reset}</button>
      )}
    </form>
  );
}
