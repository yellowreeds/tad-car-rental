import Image from "next/image";
import Link from "next/link";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";
import { CarArt } from "./car-art";

export const statusStyle = { available: "bg-brand-blue text-white", rented: "bg-brand-magenta text-white", maintenance: "bg-slate-600 text-white" };

// A marketplace catalogue card: real model photo, status, specs, condition chips, monthly fee.
export function CarCard({ car, lang, dict, priority = false }: { car: Car; lang: Locale; dict: Dictionary; priority?: boolean }) {
  const n = (v: number) => v.toLocaleString(lang);
  const count = (t: string) => car.history.filter((h) => h.type === t).length;
  const accidents = count("accident");
  const panels = count("panel");
  const c = dict.card;
  return (
    <li>
      <Link
        href={`/${lang}/cars/${car.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-brand-blue hover:shadow-[0_6px_20px_-8px_rgb(36_50_163/0.35)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {car.photo ? (
            <Image
              src={car.photo.file}
              alt={`${car.brand[lang]} ${car.model[lang]}`}
              fill
              priority={priority}
              sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <CarArt car={car} className="absolute inset-0 m-auto w-4/5" />
          )}
          <span className={`absolute left-0 top-3 rounded-r px-2.5 py-1 text-xs font-bold ${statusStyle[car.status]}`}>{dict.status[car.status]}</span>
          <span className="absolute bottom-2 right-2 rounded bg-black/65 px-1.5 py-0.5 text-[11px] font-medium text-white">{c.photoNote}</span>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[13px] font-medium text-muted-foreground">{car.brand[lang]} · {car.year}</p>
          <h2 className="mt-0.5 text-[17px] font-bold leading-snug text-brand-ink">{car.model[lang]}</h2>
          <p className="truncate text-[13px] text-muted-foreground">{car.trim[lang]}</p>
          <p className="mt-2.5 text-[13px] text-brand-ink/85">
            {fill(c.km, { km: n(car.mileageKm) })} <span aria-hidden className="text-border">|</span> {dict.fuel[car.fuel]} <span aria-hidden className="text-border">|</span> {car.location.region[lang]}
          </p>
          <ul className="mb-4 mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
            {accidents === 0 ? (
              <li className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">{c.noAccident}</li>
            ) : (
              <li className="rounded bg-amber-50 px-2 py-1 text-amber-900">{fill(c.accident, { n: accidents })}</li>
            )}
            {panels > 0 && <li className="rounded bg-secondary px-2 py-1 text-brand-deep">{fill(c.panel, { n: panels })}</li>}
          </ul>
          <p className="tnum mt-auto flex items-baseline gap-1 border-t border-border pt-3 text-brand-ink">
            <span className="text-sm font-semibold">{c.perMonth}</span>
            <span className="text-[22px] font-extrabold tracking-tight text-primary">{n(car.monthlyFeeKrw)}</span>
            <span className="text-sm font-semibold">{c.won}</span>
          </p>
        </div>
      </Link>
    </li>
  );
}
