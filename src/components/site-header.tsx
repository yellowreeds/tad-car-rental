import Link from "next/link";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { LocaleSwitch } from "./locale-switch";
import { Logo } from "./logo";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link href={`/${lang}`} aria-label={`TAD ${dict.brand.name}`}>
          <Logo name={dict.brand.name} />
        </Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-7">
          <Link href={`/${lang}#cars`} className="hidden font-medium hover:text-primary md:block">{dict.nav.cars}</Link>
          <Link href={`/${lang}#record`} className="hidden font-medium hover:text-primary md:block">{dict.nav.record}</Link>
          <Suspense fallback={<span className="w-14" />}>
            <LocaleSwitch lang={lang} label={dict.language} />
          </Suspense>
          <a
            href="tel:15226373"
            className="flex h-10 items-center gap-2 rounded-md bg-brand-magenta px-4 font-semibold text-white transition-colors hover:bg-brand-magenta/90"
          >
            <Phone className="size-4" aria-hidden />
            <span className="font-display tnum hidden sm:inline">{dict.cta.call}</span>
            <span className="sm:hidden">{dict.cta.consult}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
