import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { LocaleSwitch } from "./locale-switch";
import { LogoMark } from "./logo";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-white/15 bg-brand-blue text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4">
        <Link href={`/${lang}`} aria-label={`TAD ${dict.brand.name}`} className="flex items-center gap-3">
          <LogoMark light className="h-7" />
          <span className="hidden text-sm font-semibold sm:block">{dict.brand.name}</span>
        </Link>
        <nav className="ml-2 hidden gap-6 text-[15px] font-semibold md:flex">
          {(["new", "used", "commercial"] as const).map((c) => (
            <Link key={c} href={`/${lang}/cars?category=${c}`} className="hover:underline">{dict.category[c]}</Link>
          ))}
          <Link href={`/${lang}#record`} className="hover:underline">{dict.nav.record}</Link>
        </nav>
        <div className="ml-auto flex items-center gap-4 text-sm">
          <Suspense fallback={<span className="w-14" />}>
            <LocaleSwitch lang={lang} label={dict.language} />
          </Suspense>
          <a href="tel:15226373" className="hidden items-center gap-1.5 font-semibold sm:flex">
            <Phone className="size-4" aria-hidden />
            <span className="tnum">1522-6373</span>
          </a>
          <a href="tel:15226373" className="btn !h-10">{dict.cta.consult}</a>
        </div>
      </div>
    </header>
  );
}
