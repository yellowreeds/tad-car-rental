import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import type { CommercialVehicle } from "@/lib/schema";
import { badgeClass, CardFrame, PriceLine, statusStyle } from "./car-card";

// A commercial vehicle: commercial specs, and a monthly fee and/or a sale price, whichever TAD has set.
export function CommercialCard({ vehicle: v, lang, dict, priority = false }: { vehicle: CommercialVehicle; lang: Locale; dict: Dictionary; priority?: boolean }) {
  const n = (x: number) => x.toLocaleString(lang);
  const c = dict.card;
  return (
    <CardFrame
      href={`/${lang}/cars/${v.id}`}
      photo={v.photo}
      name={`${v.brand[lang]} ${v.model[lang]}`}
      badge={<span className={`${badgeClass} ${statusStyle[v.status]}`}>{dict.status[v.status]}</span>}
      note={c.photoNote}
      priority={priority}
    >
      <p className="text-[13px] font-medium text-muted-foreground">{v.brand[lang]} · {v.year}</p>
      <h2 className="mt-0.5 text-[17px] font-bold leading-snug text-brand-ink">{v.model[lang]}</h2>
      <p className="truncate text-[13px] text-muted-foreground">{v.trim[lang]}</p>
      <p className="mt-2.5 mb-4 text-[13px] text-brand-ink/85">
        {dict.vehicleType[v.vehicleType]} <span aria-hidden className="text-border">|</span> {fill(c.tonnage, { t: v.tonnage })} <span aria-hidden className="text-border">|</span> {fill(c.km, { km: n(v.mileageKm) })} <span aria-hidden className="text-border">|</span> {v.location.region[lang]}
      </p>
      <div className="mt-auto space-y-1 border-t border-border pt-3">
        {v.monthlyFeeKrw !== undefined && <PriceLine prefix={c.perMonth} value={n(v.monthlyFeeKrw)} suffix={c.won} />}
        {v.salePriceKrw !== undefined && <PriceLine prefix="" value={n(v.salePriceKrw)} suffix={c.won} label={c.salePrice} />}
      </div>
    </CardFrame>
  );
}
