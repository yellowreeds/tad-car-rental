import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { categories, type Category } from "@/lib/schema";

// New / used / commercial switch for the catalogue. A plain nav of links, so it works on phones and without JS.
export function CategoryTabs({ lang, dict, current }: { lang: Locale; dict: Dictionary; current: Category }) {
  return (
    <nav aria-label={dict.picker.category} className="mb-6 flex gap-2 overflow-x-auto">
      {categories.map((c) => (
        <Link
          key={c}
          href={`/${lang}/cars?category=${c}`}
          aria-current={c === current ? "page" : undefined}
          className={`inline-flex h-11 shrink-0 items-center rounded-md border px-5 font-semibold transition-colors ${
            c === "commercial"
              ? `ml-auto border-brand-magenta ${c === current ? "bg-brand-magenta text-white" : "text-brand-magenta hover:bg-brand-magenta/10"}`
              : c === current ? "border-brand-blue bg-brand-blue text-white" : "border-input hover:border-brand-blue hover:text-primary"
          }`}
        >
          {dict.path[c]}
        </Link>
      ))}
    </nav>
  );
}
