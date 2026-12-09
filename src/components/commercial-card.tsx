import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import type { CommercialVehicle } from "@/lib/schema";
import { badgeClass, CardFrame, PriceLine, statusStyle } from "./car-card";

// A commercial vehicle: commercial specs, and a monthly fee and/or a sale price, whichever TAD has set.
export function CommercialCard({ vehicle: v, lang, dict, priority = false, index = 0, as: H = "h2" }: { vehicle: CommercialVehicle; lang: Locale; dict: Dictionary; priority?: boolean; index?: number; as?: "h2" | "h3" }) {
  const n = (x: number) => x.toLocaleString(lang);
  const c = dict.card;
  return (
    <CardFrame
      href={`/${lang}/cars/${v.id}`}
      id={v.id}
      index={index}
      photo={v.photo}
      name={`${v.brand[lang]} ${v.model[lang]}`}
      badge={<span className={`${badgeClass} ${statusStyle[v.status]}`}>{dict.status[v.status]}</span>}
      note={c.photoNote}
      priority={priority}
    >
      <p className="text-sm font-medium text-muted-foreground">{v.brand[lang]} · {v.year}</p>
      <H className="mt-0.5 t-card text-brand-ink">{v.model[lang]}</H>
      <p className="truncate text-sm text-muted-foreground">{v.trim[lang]}</p>
      <p className="mt-2.5 mb-4 text-sm text-brand-ink/85">
        {[dict.vehicleType[v.vehicleType], v.tonnage !== undefined && fill(c.tonnage, { t: v.tonnage }), fill(c.km, { km: n(v.mileageKm) }), v.location.region[lang]].filter(Boolean).join(" | ")}
      </p>
      <div className="mt-auto space-y-1 border-t border-border pt-3">
        {v.monthlyFeeKrw !== undefined && <PriceLine prefix={c.perMonth} value={v.monthlyFeeKrw} lang={lang} />}
        {v.salePriceKrw !== undefined && <PriceLine prefix="" value={v.salePriceKrw} lang={lang} label={c.salePrice} />}
      </div>
    </CardFrame>
  );
}
