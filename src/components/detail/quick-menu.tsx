"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Clock, Heart } from "lucide-react";
import { RECENT, SAVED, useList } from "@/lib/local-list";
import type { Locale } from "@/i18n/dictionaries";

type Item = { id: string; name: string };
type Labels = { open: string; recent: string; saved: string; top: string; emptyRecent: string; emptySaved: string };

// Records that this car was viewed (for the quick menu). Renders nothing.
export function TrackView({ id }: { id: string }) {
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(RECENT) ?? "[]") as string[];
      localStorage.setItem(RECENT, JSON.stringify([id, ...list.filter((x) => x !== id)].slice(0, 8)));
      window.dispatchEvent(new Event("tad:lists"));
    } catch {
      /* storage unavailable */
    }
  }, [id]);
  return null;
}

// Lotte's floating right-hand menu, trimmed to what is real here: recently viewed, saved cars, back to top.
export function QuickMenu({ lang, cars, labels }: { lang: Locale; cars: Item[]; labels: Labels }) {
  const [open, setOpen] = useState<"recent" | "saved" | null>(null);
  const recent = useList(RECENT);
  const saved = useList(SAVED);
  const byId = new Map(cars.map((c) => [c.id, c.name]));
  const list = (open === "saved" ? saved : recent).filter((id) => byId.has(id));
  const tab = (key: "recent" | "saved", Icon: typeof Clock, label: string, n: number) => (
    <button type="button" aria-expanded={open === key} aria-label={label} onClick={() => setOpen(open === key ? null : key)} className="relative flex size-12 flex-col items-center justify-center rounded-md text-brand-ink hover:bg-secondary">
      <Icon className="size-5" aria-hidden />
      <span className="mt-0.5 text-[10px] font-semibold">{label}</span>
      {n > 0 && <span className="tnum absolute right-0 top-0 min-w-4 rounded-full bg-brand-magenta px-1 text-center text-[10px] font-bold text-white">{n}</span>}
    </button>
  );
  return (
    <aside aria-label={labels.open} className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 min-[1440px]:block">
      {open && (
        <div className="absolute right-full top-0 mr-2 w-64 rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="mb-2 text-sm font-bold">{open === "saved" ? labels.saved : labels.recent}</p>
          {list.length ? (
            <ul className="space-y-1 text-sm">
              {list.map((id) => (
                <li key={id}><Link href={`/${lang}/cars/${id}`} className="block rounded px-2 py-1.5 hover:bg-secondary">{byId.get(id)}</Link></li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">{open === "saved" ? labels.emptySaved : labels.emptyRecent}</p>
          )}
        </div>
      )}
      <div className="flex flex-col gap-1 rounded-xl border border-border bg-card p-1.5 shadow-md">
        {tab("recent", Clock, labels.recent, recent.filter((id) => byId.has(id)).length)}
        {tab("saved", Heart, labels.saved, saved.filter((id) => byId.has(id)).length)}
        <button type="button" aria-label={labels.top} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex size-12 flex-col items-center justify-center rounded-md text-brand-ink hover:bg-secondary">
          <ArrowUp className="size-5" aria-hidden />
          <span className="mt-0.5 text-[10px] font-semibold">TOP</span>
        </button>
      </div>
    </aside>
  );
}
