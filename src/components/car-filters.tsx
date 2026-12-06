import Link from "next/link";
import { Search } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { carSchema, feeBands, type Filters } from "@/lib/schema";

const fuels = carSchema.shape.fuel.options;
const bodyTypes = carSchema.shape.bodyType.options;
const sorts = ["fee-asc", "fee-desc", "year-desc", "km-asc"] as const;

const field =
  "h-12 w-full rounded-md border border-input bg-background px-3 text-base text-brand-ink placeholder:text-muted-foreground";

// A plain GET form: filters live in the URL, so it works without client JS and is shareable.
export function CarFilters({ lang, dict, values }: { lang: Locale; dict: Dictionary; values: Filters }) {
  const f = dict.filters;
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
  return (
    <form
      action={`/${lang}`}
      className="rise space-y-5 rounded-lg border-t-[5px] border-brand-magenta bg-card p-5 shadow-[0_24px_48px_-24px_rgb(18_22_58/0.35)] sm:p-7"
    >
      <h2 className="text-xl font-bold text-brand-ink">{dict.find.title}</h2>
      <label className="relative block">
        <span className="sr-only">{f.search}</span>
        <Search className="absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-primary" aria-hidden />
        <input name="q" defaultValue={values.q} placeholder={f.searchPlaceholder} className={`${field} pl-11`} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {select("fuel", f.fuel, fuels, dict.fuel, values.fuel)}
        {select("bodyType", f.bodyType, bodyTypes, dict.bodyType, values.bodyType)}
        {select("maxFee", f.maxFee, feeBands, dict.maxFee, values.maxFee)}
        {select("sort", f.sort, sorts, dict.sort, values.sort)}
      </div>
      <div className="flex items-center gap-2">
        <button type="submit" className="h-12 rounded-md bg-primary px-8 font-semibold text-primary-foreground transition-colors hover:bg-brand-deep">
          {f.apply}
        </button>
        <Link href={`/${lang}#cars`} className="flex h-12 items-center rounded-md px-4 font-medium text-muted-foreground hover:text-primary">
          {f.reset}
        </Link>
      </div>
    </form>
  );
}
