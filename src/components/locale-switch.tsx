"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/dictionaries";

export function LocaleSwitch({ lang, label }: { lang: Locale; label: string }) {
  const [, seg, ...rest] = usePathname().split("/");
  const other = lang === "ko" ? "en" : "ko";
  const href = `/${other}${hasLocale(seg) && rest.length ? "/" + rest.join("/") : ""}`;
  return (
    <Link href={href} hrefLang={other} className="font-medium text-muted-foreground hover:text-primary">
      {label}
    </Link>
  );
}
