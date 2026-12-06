import { CarFront, ClipboardList, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";

const typeIcon = { usage: ClipboardList, insurance: ShieldCheck, repair: Wrench, panel: CarFront, accident: TriangleAlert };

export function RecordShowcase({ car, lang, dict }: { car: Car; lang: Locale; dict: Dictionary }) {
  const r = dict.record;
  return (
    <section id="record" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[5fr_6fr] lg:py-24">
        <div>
          <h2 className="max-w-md text-balance text-3xl font-extrabold leading-tight tracking-tight text-brand-deep sm:text-4xl">{r.title}</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-brand-ink/80">{r.body}</p>
        </div>

        <figure className="rounded-lg bg-card shadow-[0_28px_56px_-28px_rgb(21_31_107/0.5)]">
          <figcaption className="flex flex-wrap items-center justify-between gap-2 rounded-t-lg bg-brand-deep px-5 py-4 text-white">
            <span>
              <span className="block text-sm text-white/75">{r.sample}</span>
              <span className="font-bold">{car.brand[lang]} {car.model[lang]}</span>
            </span>
            <span className="font-display tnum rounded bg-white px-3 py-1 text-lg font-bold text-brand-deep">{car.plate}</span>
          </figcaption>
          {car.history.length ? (
            <ul className="divide-y divide-dashed divide-border">
              {car.history.map((h) => {
                const Icon = typeIcon[h.type];
                return (
                  <li key={h.date + h.type} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-5 py-4 sm:grid-cols-[7rem_8rem_1fr_auto] sm:items-center">
                    <time className="font-display tnum text-sm font-semibold text-muted-foreground">{h.date}</time>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-primary"><Icon className="size-4" aria-hidden />{r.types[h.type]}</span>
                    <span className="col-span-2 sm:col-span-1">{h.description[lang]}</span>
                    <span className="font-display tnum col-span-2 font-semibold sm:col-span-1 sm:text-right">
                      {h.costKrw ? `₩${h.costKrw.toLocaleString(lang)}` : "—"}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="p-5 text-muted-foreground">{r.none}</p>
          )}
        </figure>
      </div>
    </section>
  );
}
