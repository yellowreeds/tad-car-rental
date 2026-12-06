import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { LogoMark } from "./logo";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <footer className="on-dark bg-brand-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <LogoMark light className="h-8" />
          <p className="font-semibold">{dict.brand.name}</p>
          <p className="max-w-md text-sm text-white/80">{dict.footer.address}</p>
        </div>
        <div className="space-y-2 md:text-right">
          <p className="text-sm text-white/80">{dict.footer.phone}</p>
          <a href="tel:15226373" className="tnum text-3xl font-bold tracking-tight hover:underline">1522-6373</a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-white/70">
          <p>© TAD {dict.brand.name}. {dict.footer.rights}</p>
          <span className="flex gap-5">
            <Link href={`/${lang}/credits`} className="hover:text-white">{dict.footer.credits}</Link>
            <Link href={`/${lang}/admin`} className="hover:text-white">{dict.footer.admin}</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
