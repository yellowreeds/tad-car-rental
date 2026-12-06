import Link from "next/link";
import { Fuel, Gauge, MapPin, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";
import { CarArt } from "./car-art";

export const statusDot = { available: "bg-brand-blue", rented: "bg-brand-magenta", maintenance: "bg-slate-500" };

export function CarCard({ car, lang, dict }: { car: Car; lang: Locale; dict: Dictionary }) {
  const n = (v: number) => v.toLocaleString(lang);
  const count = (t: string) => car.history.filter((h) => h.type === t).length;
  const accidents = count("accident");
  const panels = count("panel");
  const c = dict.card;
  return (
    <li>
      <Link
        href={`/${lang}/cars/${car.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-card shadow-[0_1px_2px_rgb(18_22_58/0.05),0_10px_30px_-14px_rgb(18_22_58/0.2)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(18_22_58/0.06),0_24px_44px_-16px_rgb(36_50_163/0.35)] active:scale-[.99]"
      >
        {/* Mock-up illustration until real photos exist. */}
        <div className="relative bg-gradient-to-b from-[#faf8f2] to-[#ebe6d9] px-6 pb-4 pt-12">
          <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-ink shadow-sm">
            <span aria-hidden className={`size-2 rounded-full ${statusDot[car.status]}`} />
            {dict.status[car.status]}
          </span>
          <CarArt car={car} className="w-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-2 group-hover:scale-[1.03]" />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm font-medium text-brand-ink/65">{car.brand[lang]}</p>
          <h3 className="mt-0.5 text-xl font-semibold leading-snug tracking-tight text-brand-ink">{car.model[lang]}</h3>
          <p className="text-sm text-brand-ink/65">{car.trim[lang]}</p>

          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-brand-ink/80">
            <li className="flex items-center gap-1.5"><Gauge className="size-4 text-primary" aria-hidden />{car.year} · {fill(c.km, { km: n(car.mileageKm) })}</li>
            <li className="flex items-center gap-1.5"><Fuel className="size-4 text-primary" aria-hidden />{dict.fuel[car.fuel]}</li>
            <li className="flex items-center gap-1.5"><MapPin className="size-4 text-primary" aria-hidden />{car.location.region[lang]}</li>
          </ul>

          <ul className="mb-6 mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            {accidents === 0 ? (
              <li className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-900"><ShieldCheck className="size-3.5" aria-hidden />{c.noAccident}</li>
            ) : (
              <li className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-950"><TriangleAlert className="size-3.5" aria-hidden />{fill(c.accident, { n: accidents })}</li>
            )}
            {panels > 0 && (
              <li className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-brand-deep"><Wrench className="size-3.5" aria-hidden />{fill(c.panel, { n: panels })}</li>
            )}
          </ul>

          <p className="tnum mt-auto flex items-baseline gap-1.5 text-brand-ink">
            <span className="text-sm font-medium text-brand-ink/65">{c.perMonth}</span>
            <span className="text-3xl font-bold tracking-tight text-primary">{n(car.monthlyFeeKrw)}</span>
            <span className="text-sm font-medium text-brand-ink/65">{c.won}</span>
          </p>
        </div>
      </Link>
    </li>
  );
}
