import Link from "next/link";
import { Search } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { carSchema, feeBands, type Filters } from "@/lib/schema";

const fuels = carSchema.shape.fuel.options;
const bodyTypes = carSchema.shape.bodyType.options;
const sorts = ["fee-asc", "fee-desc", "year-desc", "km-asc"] as const;

const field = "h-11 w-full rounded-lg border bg-background px-3 text-sm";

// A plain GET form: filters live in the URL, so it works without client JS and is shareable.
export function CarFilters({ lang, dict, values }: { lang: Locale; dict: Dictionary; values: Filters }) {
  const f = dict.filters;
  const select = (name: string, label: string, options: readonly string[], labels: Record<string, string>, current?: string | number) => (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <select name={name} defaultValue={current?.toString() ?? ""} className={field}>
        <option value="">{f.all}</option>
        {options.map((o) => (
          <option key={o} value={o}>{labels[o]}</option>
        ))}
      </select>
    </label>
  );
  return (
    <form action={`/${lang}`} className="space-y-4 rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
      <label className="relative block">
        <span className="sr-only">{f.search}</span>
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          name="q"
          defaultValue={values.q}
          placeholder={f.searchPlaceholder}
          className={`${field} pl-9`}
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {select("fuel", f.fuel, fuels, dict.fuel, values.fuel)}
        {select("bodyType", f.bodyType, bodyTypes, dict.bodyType, values.bodyType)}
        {select("maxFee", f.maxFee, feeBands, dict.maxFee, values.maxFee)}
        {select("sort", f.sort, sorts, dict.sort, values.sort)}
      </div>
      <div className="flex gap-3">
        <button type="submit" className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground">
          {f.apply}
        </button>
        <Link href={`/${lang}`} className="flex h-11 items-center px-4 text-sm font-medium text-muted-foreground hover:text-foreground">
          {f.reset}
        </Link>
      </div>
    </form>
  );
}
