import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { HeaderNav, MobileMenu, StaticNav } from "./header-nav";
import { LocaleSwitch } from "./locale-switch";
import { LogoMark } from "./logo";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const labels = { category: dict.category, record: dict.nav.record, menu: dict.nav.menu };
  return (
    <header className="site-header on-dark sticky top-0 z-40 border-b border-white/15 bg-brand-blue text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4">
        <Link href={`/${lang}`} aria-label={`TAD ${dict.brand.name}`} className="flex h-11 items-center gap-3">
          <LogoMark light className="h-7" />
          <span className="hidden text-sm font-semibold sm:block">{dict.brand.name}</span>
        </Link>
        <Suspense fallback={<StaticNav lang={lang} labels={labels} />}>
          <HeaderNav lang={lang} labels={labels} />
        </Suspense>
        <div className="ml-auto flex items-center gap-4 text-sm">
          <Suspense fallback={<span className="w-14" />}>
            <LocaleSwitch lang={lang} label={dict.language} />
          </Suspense>
          <a href="tel:15226373" className="hidden h-11 items-center gap-1.5 font-semibold sm:flex">
            <Phone className="size-4" aria-hidden />
            <span className="tnum">1522-6373</span>
          </a>
          <a href="tel:15226373" className="btn !h-11">{dict.cta.consult}</a>
          <Suspense fallback={<span className="size-11 md:hidden" />}>
            <MobileMenu lang={lang} labels={labels} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
