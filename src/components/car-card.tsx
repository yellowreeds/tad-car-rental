import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { conditionSummary } from "@/lib/condition";
import { currency } from "@/lib/money";
import type { Car, Photo } from "@/lib/schema";
import { CarArt } from "./car-art";

export const statusStyle = { available: "bg-brand-blue text-white", rented: "bg-brand-magenta text-white", maintenance: "bg-slate-600 text-white", sold: "bg-slate-600 text-white" };

// The shared card shell: photo with a corner badge, then the body. Each category fills the body itself.
export function CardFrame({ href, id, photo, name, badge, note, art, priority = false, index = 0, children }: {
  href: string; id: string; photo?: Photo; name: string; badge: ReactNode; note: string; art?: ReactNode; priority?: boolean; index?: number; children: ReactNode;
}) {
  return (
    <li className="rise" style={{ "--i": index } as CSSProperties}>
      <Link
        href={href}
        className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-[0_10px_28px_-10px_rgb(36_50_163/0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <ViewTransition name={`v-${id}`} share="morph" default="none">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {photo ? (
            <Image
              src={photo.file}
              alt={name}
              fill
              priority={priority}
              sizes="(min-width:1280px) 22vw, (min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            art
          )}
          {badge}
          <span className="absolute bottom-2 right-2 rounded bg-black/65 px-1.5 py-0.5 text-xs font-medium text-white">{note}</span>
        </div>
        </ViewTransition>
        <div className="flex flex-1 flex-col p-4">{children}</div>
      </Link>
    </li>
  );
}

export const badgeClass = "absolute left-0 top-3 rounded-r px-2.5 py-1 text-xs font-bold";

// The price line every card ends with: "월 489,000원" / "Monthly ₩489,000", the figure large and the rest small.
export function PriceLine({ prefix, value, lang, note, label }: { prefix: string; value: number; lang: Locale; note?: string; label?: string }) {
  const m = currency(lang);
  return (
    <p className="tnum flex flex-wrap items-baseline gap-x-1 text-brand-ink">
      {label && <span className="mr-1 text-sm font-semibold text-muted-foreground">{label}</span>}
      {prefix && <span className="text-sm font-semibold">{prefix}</span>}
      <span className="inline-flex items-baseline">
        <span className="text-sm font-semibold">{m.before}</span>
        <span className="text-2xl font-extrabold tracking-tight text-primary">{value.toLocaleString(lang)}</span>
        <span className="text-sm font-semibold">{m.after}</span>
      </span>
      {note && <span className="ml-1 text-sm font-semibold text-muted-foreground">{note}</span>}
    </p>
  );
}

// A fleet car: real model photo, status, specs, condition chips, monthly fee.
export function CarCard({ car, lang, dict, priority = false, index = 0, as: H = "h2" }: { car: Car; lang: Locale; dict: Dictionary; priority?: boolean; index?: number; as?: "h2" | "h3" }) {
  const n = (v: number) => v.toLocaleString(lang);
  const { accidents, panelWork: panels } = conditionSummary(car);
  const c = dict.card;
  return (
    <CardFrame
      href={`/${lang}/cars/${car.id}`}
      id={car.id}
      index={index}
      photo={car.photo}
      name={`${car.brand[lang]} ${car.model[lang]}`}
      art={<CarArt car={car} className="absolute inset-0 m-auto w-4/5" />}
      badge={<span className={`${badgeClass} ${statusStyle[car.status]}`}>{dict.status[car.status]}</span>}
      note={c.photoNote}
      priority={priority}
    >
      <p className="text-sm font-medium text-muted-foreground">{car.brand[lang]} · {car.year}</p>
      <H className="mt-0.5 t-card text-brand-ink">{car.model[lang]}</H>
      <p className="truncate text-sm text-muted-foreground">{car.trim[lang]}</p>
      <p className="mt-2.5 text-sm text-brand-ink/85">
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
      <div className="mt-auto border-t border-border pt-3">
        <PriceLine prefix={c.perMonth} value={car.monthlyFeeKrw} lang={lang} />
      </div>
    </CardFrame>
  );
}
