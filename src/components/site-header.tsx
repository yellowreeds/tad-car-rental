import Link from "next/link";
import { Suspense } from "react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { LocaleSwitch } from "./locale-switch";
import { Logo } from "./logo";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="glass sticky top-0 z-40 border-b border-black/10">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 text-sm">
        <Link href={`/${lang}`} aria-label={`TAD ${dict.brand.name}`}>
          <Logo name={dict.brand.name} />
        </Link>
        <nav className="flex items-center gap-5 sm:gap-7">
          <Link href={`/${lang}#cars`} className="hidden font-medium transition-colors hover:text-primary md:block">{dict.nav.cars}</Link>
          <Link href={`/${lang}#record`} className="hidden font-medium transition-colors hover:text-primary md:block">{dict.nav.record}</Link>
          <Suspense fallback={<span className="w-14" />}>
            <LocaleSwitch lang={lang} label={dict.language} />
          </Suspense>
          <a href="tel:15226373" className="btn !h-9 !px-4 text-sm">{dict.cta.consult}</a>
        </nav>
      </div>
    </header>
  );
}
