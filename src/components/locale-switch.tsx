"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/dictionaries";

export function LocaleSwitch({ lang, label }: { lang: Locale; label: string }) {
  const [, seg, ...rest] = usePathname().split("/");
  const qs = useSearchParams().toString();
  const other = lang === "ko" ? "en" : "ko";
  const href = `/${other}${hasLocale(seg) && rest.length ? "/" + rest.join("/") : ""}${qs ? `?${qs}` : ""}`;
  return (
    <Link href={href} hrefLang={other} className="font-semibold text-white/85 hover:text-white hover:underline">
      {label}
    </Link>
  );
}
