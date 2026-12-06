import { CarFront, ClipboardList, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";

const typeIcon = { usage: ClipboardList, insurance: ShieldCheck, repair: Wrench, panel: CarFront, accident: TriangleAlert };

// The dated history of one car, laid out like an inspection record.
export function RecordSheet({ car, lang, dict, caption }: { car: Car; lang: Locale; dict: Dictionary; caption: string }) {
  const r = dict.record;
  return (
    <figure className="overflow-hidden rounded-[28px] bg-card shadow-[0_1px_2px_rgb(18_22_58/0.05),0_28px_56px_-28px_rgb(21_31_107/0.45)]">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-brand-deep px-6 py-5 text-white">
        <span>
          <span className="block text-sm text-white/75">{caption}</span>
          <span className="text-lg font-semibold tracking-tight">{car.brand[lang]} {car.model[lang]}</span>
        </span>
        <span className="tnum text-lg font-semibold tracking-wide text-white/90">{car.plate}</span>
      </figcaption>
      {car.history.length ? (
        <ul className="lights-on divide-y divide-border">
          {car.history.map((h, i) => {
            const Icon = typeIcon[h.type];
            return (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-6 py-5 sm:grid-cols-[7rem_9rem_1fr_auto] sm:items-center">
                <time className="tnum text-sm font-medium text-brand-ink/65">{h.date}</time>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-primary"><Icon className="size-4" aria-hidden />{r.types[h.type]}</span>
                <span className="col-span-2 sm:col-span-1">
                  {h.description[lang]}
                  {h.parts && <span className="mt-0.5 block text-sm text-brand-ink/80">{h.parts.map((p) => p[lang]).join(" · ")}</span>}
                </span>
                <span className="tnum col-span-2 font-semibold sm:col-span-1 sm:text-right">{h.costKrw ? `₩${h.costKrw.toLocaleString(lang)}` : "—"}</span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="p-6 text-brand-ink/65">{r.none}</p>
      )}
    </figure>
  );
}
