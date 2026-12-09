import { won } from "@/lib/money";
import { CarFront, ClipboardList, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";

const typeIcon = { usage: ClipboardList, insurance: ShieldCheck, repair: Wrench, panel: CarFront, accident: TriangleAlert };

// The dated history of one car, laid out like an inspection record.
export function RecordSheet({ car, lang, dict, caption }: { car: Car; lang: Locale; dict: Dictionary; caption: string }) {
  const r = dict.record;
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-card">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-brand-deep px-5 py-4 text-white">
        <span>
          <span className="block text-sm text-white/75">{caption}</span>
          <span className="font-bold">{car.brand[lang]} {car.model[lang]}</span>
        </span>
        <span className="tnum rounded bg-white px-2.5 py-1 text-sm font-bold text-brand-deep">{car.plate}</span>
      </figcaption>
      {car.history.length ? (
        <ul className="divide-y divide-border">
          {car.history.map((h, i) => {
            const Icon = typeIcon[h.type];
            return (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[7rem_9rem_1fr_auto] sm:items-center">
                <time className="tnum text-sm font-medium text-muted-foreground">{h.date}</time>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-primary"><Icon className="size-4" aria-hidden />{r.types[h.type]}</span>
                <span className="col-span-2 sm:col-span-1">
                  {h.description[lang]}
                  {h.parts && <span className="mt-0.5 block text-sm text-brand-ink/80">{h.parts.map((p) => p[lang]).join(" · ")}</span>}
                </span>
                <span className="tnum col-span-2 font-semibold sm:col-span-1 sm:text-right">{h.costKrw ? won(h.costKrw, lang) : "—"}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="p-5 text-muted-foreground">{r.none}</p>
      )}
    </figure>
  );
}
