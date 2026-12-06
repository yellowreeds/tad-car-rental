import { Fuel, Gauge, MapPin, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";
import { CarArt } from "./car-art";

const statusStyle = {
  available: "bg-brand-blue text-white",
  rented: "bg-brand-magenta text-white",
  maintenance: "bg-slate-600 text-white",
};

export function CarCard({ car, lang, dict }: { car: Car; lang: Locale; dict: Dictionary }) {
  const n = (v: number) => v.toLocaleString(lang);
  const count = (t: string) => car.history.filter((h) => h.type === t).length;
  const accidents = count("accident");
  const panels = count("panel");
  const c = dict.card;
  return (
    <li className="group flex flex-col overflow-hidden rounded-lg border bg-card shadow-[0_1px_2px_rgb(18_22_58/0.06),0_8px_24px_-12px_rgb(18_22_58/0.18)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(18_22_58/0.08),0_18px_36px_-14px_rgb(36_50_163/0.35)]">
      {/* Mock-up illustration until real photos exist. */}
      <div className="relative bg-gradient-to-b from-secondary to-[#d3d9f3] px-6 pb-3 pt-10">
        <span className={`ribbon-cut absolute left-0 top-0 px-4 pb-5 pt-2 text-sm font-semibold ${statusStyle[car.status]}`}>
          {dict.status[car.status]}
        </span>
        <CarArt car={car} className="w-full transition-transform duration-500 ease-out group-hover:translate-x-1" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-medium text-muted-foreground">{car.brand[lang]}</p>
        <h3 className="mt-0.5 text-xl font-bold leading-snug text-brand-ink">{car.model[lang]}</h3>
        <p className="text-sm text-muted-foreground">{car.trim[lang]}</p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-brand-ink">
          <li className="flex items-center gap-1.5"><Gauge className="size-4 text-primary" aria-hidden />{car.year} · {fill(c.km, { km: n(car.mileageKm) })}</li>
          <li className="flex items-center gap-1.5"><Fuel className="size-4 text-primary" aria-hidden />{dict.fuel[car.fuel]}</li>
          <li className="flex items-center gap-1.5"><MapPin className="size-4 text-primary" aria-hidden />{car.location.region[lang]}</li>
        </ul>

        <ul className="mb-5 mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          {accidents === 0 ? (
            <li className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-900"><ShieldCheck className="size-3.5" aria-hidden />{c.noAccident}</li>
          ) : (
            <li className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-950"><TriangleAlert className="size-3.5" aria-hidden />{fill(c.accident, { n: accidents })}</li>
          )}
          {panels > 0 && (
            <li className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-brand-deep"><Wrench className="size-3.5" aria-hidden />{fill(c.panel, { n: panels })}</li>
          )}
        </ul>

        <div className="mt-auto flex items-baseline gap-1.5 border-t border-dashed border-border pt-4">
          <span className="text-sm font-semibold text-muted-foreground">{c.perMonth}</span>
          <span className="font-display tnum text-3xl font-bold text-primary">{n(car.monthlyFeeKrw)}</span>
          <span className="text-sm font-semibold text-muted-foreground">{lang === "ko" ? "원" : "KRW"}</span>
        </div>
      </div>
    </li>
  );
}
