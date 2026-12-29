"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/i18n/dictionaries";
import type { Category } from "@/lib/schema";

type Labels = { category: Record<Category, string>; record: string; menu: string };
const order: Category[] = ["new", "used", "commercial"];
const ID_PREFIX: Record<string, Category> = { c: "used", n: "new", t: "commercial" };

// Which category the visitor is in: the list says so in its URL, a detail page in its id.
export function useActiveCategory(lang: Locale): Category | undefined {
  const rest = usePathname().replace(`/${lang}`, "");
  const sp = useSearchParams();
  if (rest === "/cars") return (order as string[]).includes(sp.get("category") ?? "") ? (sp.get("category") as Category) : "used";
  const m = rest.match(/^\/cars\/([cnt])\d/);
  return m ? ID_PREFIX[m[1]] : undefined;
}

// Commercial vehicles are financed, not rented, so that link is drawn as its own chip.
const links = (lang: Locale, labels: Labels, active: Category | undefined, className: string, activeClass: string) => [
  ...order.map((c) => (
    <Link
      key={c}
      href={`/${lang}/cars?category=${c}`}
      aria-current={c === active ? "page" : undefined}
      className={`${className} ${c === "commercial" ? "rounded-md bg-white/15 px-3 hover:no-underline hover:bg-white/25" : ""} ${c === active ? (c === "commercial" ? "!bg-brand-magenta text-white" : activeClass) : ""}`}
    >
      {labels.category[c]}
    </Link>
  )),
  <Link key="record" href={`/${lang}#record`} className={className}>{labels.record}</Link>,
];

const desktop = "hover:underline underline-offset-8 decoration-2";
const desktopActive = "underline";

export function StaticNav({ lang, labels }: { lang: Locale; labels: Labels }) {
  return <nav className="ml-2 hidden gap-6 text-base font-semibold md:flex">{links(lang, labels, undefined, desktop, desktopActive)}</nav>;
}

export function HeaderNav({ lang, labels }: { lang: Locale; labels: Labels }) {
  const active = useActiveCategory(lang);
  return <nav className="ml-2 hidden gap-6 text-base font-semibold md:flex">{links(lang, labels, active, desktop, desktopActive)}</nav>;
}

// Phones: a menu button that opens the same links under the header. Closes on navigation, Escape or an outside tap.
export function MobileMenu({ lang, labels }: { lang: Locale; labels: Labels }) {
  const active = useActiveCategory(lang);
  const path = usePathname();
  const sp = useSearchParams().toString();
  // The menu is open for one URL only, so navigating closes it without an effect.
  const [openKey, setOpenKey] = useState<string>();
  const key = `${path}?${sp}`;
  const open = openKey === key;
  const setOpen = (v: boolean) => setOpenKey(v ? key : undefined);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const away = (e: PointerEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false);
    addEventListener("keydown", esc);
    addEventListener("pointerdown", away);
    return () => { removeEventListener("keydown", esc); removeEventListener("pointerdown", away); };
  }, [open]);
  return (
    <div ref={box} className="md:hidden">
      <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={labels.menu} onClick={() => setOpen(!open)} className="flex size-11 items-center justify-center rounded-md hover:bg-white/10">
        {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
      </button>
      {open && (
        <nav id="mobile-nav" className="animate-in fade-in slide-in-from-top-2 absolute inset-x-0 top-full duration-200 border-b border-white/15 bg-brand-deep px-4 pb-3 pt-1 shadow-lg">
          <div className="mx-auto flex max-w-7xl flex-col">
            {links(lang, labels, active, "flex h-12 items-center border-b border-white/10 text-base font-semibold last:border-0", "text-white underline decoration-2 underline-offset-8")}
          </div>
        </nav>
      )}
    </div>
  );
}
