import Link from "next/link";
import companyJson from "../../data/company.json";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { categories } from "@/lib/schema";
import { LogoMark } from "./logo";

type Company = { registrationNumber: string | null; representative: string | null; privacyUrl: string | null; termsUrl: string | null };
const company: Company = companyJson;
const link = "inline-flex min-h-11 items-center text-white/80 transition-colors hover:text-white";

// Company details come from data/company.json; a field that is still null is simply not shown, never invented.
export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const legal = [
    company.representative && [f.representative, company.representative],
    company.registrationNumber && [f.registration, company.registrationNumber],
  ].filter(Boolean) as [string, string][];
  return (
    <footer className="on-dark bg-brand-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="space-y-4">
          <LogoMark light className="h-8" />
          <p className="font-semibold">{dict.brand.name}</p>
          <p className="max-w-md text-sm text-white/80">{f.address}</p>
          <p className="text-sm text-white/80">{f.phone}</p>
          <a href="tel:15226373" className="tnum inline-flex min-h-11 items-center text-3xl font-bold tracking-tight hover:underline">1522-6373</a>
        </div>
        <nav aria-label={f.vehicles}>
          <p className="mb-2 text-sm font-bold text-white">{f.vehicles}</p>
          <ul>
            {categories.map((c) => (
              <li key={c}><Link href={`/${lang}/cars?category=${c}`} className={link}>{dict.category[c]}</Link></li>
            ))}
            <li><Link href={`/${lang}#record`} className={link}>{dict.nav.record}</Link></li>
          </ul>
        </nav>
        <nav aria-label={f.info}>
          <p className="mb-2 text-sm font-bold text-white">{f.info}</p>
          <ul>
            {company.privacyUrl && <li><a href={company.privacyUrl} className={link}>{f.privacy}</a></li>}
            {company.termsUrl && <li><a href={company.termsUrl} className={link}>{f.terms}</a></li>}
            <li><Link href={`/${lang}/credits`} className={link}>{f.credits}</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-1 px-4 py-4 text-xs text-white/70">
          <p>© TAD {dict.brand.name}. {f.rights}</p>
          {legal.length > 0 && (
            <p className="flex flex-wrap gap-x-4">
              {legal.map(([k, v]) => <span key={k}>{k} <span className="tnum">{v}</span></span>)}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
