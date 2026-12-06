import Link from "next/link";
import { Suspense } from "react";
import { Car } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { LocaleSwitch } from "./locale-switch";

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-bold">
          <Car className="size-5 text-primary" aria-hidden />
          {dict.siteName}
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href={`/${lang}#results`} className="font-medium">{dict.nav.cars}</Link>
          <Link href={`/${lang}/admin`} className="text-muted-foreground hover:text-foreground">
            {dict.nav.admin}
          </Link>
          <Suspense fallback={<span className="w-12" />}>
            <LocaleSwitch lang={lang} label={dict.language} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
