import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { lowestFee } from "@/lib/listing";
import type { NewModel } from "@/lib/schema";
import { badgeClass, CardFrame, PriceLine } from "./car-card";

// A new-car model: no plate or condition, so the card shows delivery time, trims and the fee from the cheapest trim.
export function ModelCard({ model, lang, dict, priority = false }: { model: NewModel; lang: Locale; dict: Dictionary; priority?: boolean }) {
  const c = dict.card;
  return (
    <CardFrame
      href={`/${lang}/cars/${model.id}`}
      photo={model.photo}
      name={`${model.brand[lang]} ${model.model[lang]}`}
      badge={<span className={`${badgeClass} bg-brand-blue text-white`}>{fill(c.delivery, { n: model.deliveryWeeks })}</span>}
      note={c.photoNote}
      priority={priority}
    >
      <p className="text-[13px] font-medium text-muted-foreground">{model.brand[lang]} · {model.year}</p>
      <h2 className="mt-0.5 text-[17px] font-bold leading-snug text-brand-ink">{model.model[lang]}</h2>
      <p className="mt-2.5 mb-4 text-[13px] text-brand-ink/85">
        {dict.fuel[model.fuel]} <span aria-hidden className="text-border">|</span> {dict.bodyType[model.bodyType]} <span aria-hidden className="text-border">|</span> {fill(c.trims, { n: model.trims.length })}
      </p>
      <div className="mt-auto border-t border-border pt-3">
        <PriceLine prefix={c.perMonth} value={lowestFee(model).toLocaleString(lang)} suffix={`${c.won} ${c.from}`} />
      </div>
    </CardFrame>
  );
}
