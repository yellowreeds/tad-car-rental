import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { lowestFee } from "@/lib/listing";
import type { NewModel } from "@/lib/schema";
import { badgeClass, CardFrame, PriceLine } from "./car-card";

// A new-car model: no plate or condition, so the card shows delivery time, trims and the fee from the cheapest trim.
export function ModelCard({ model, lang, dict, priority = false, index = 0, as: H = "h2" }: { model: NewModel; lang: Locale; dict: Dictionary; priority?: boolean; index?: number; as?: "h2" | "h3" }) {
  const c = dict.card;
  return (
    <CardFrame
      href={`/${lang}/cars/${model.id}`}
      id={model.id}
      index={index}
      photo={model.photo}
      name={`${model.brand[lang]} ${model.model[lang]}`}
      badge={<span className={`${badgeClass} bg-brand-blue text-white`}>{fill(c.delivery, { n: model.deliveryWeeks })}</span>}
      note={c.photoNote}
      priority={priority}
    >
      <p className="text-sm font-medium text-muted-foreground">{model.brand[lang]} · {model.year}</p>
      <H className="mt-0.5 t-card text-brand-ink">{model.model[lang]}</H>
      <p className="mt-2.5 mb-4 text-sm text-brand-ink/85">
        {dict.fuel[model.fuel]} <span aria-hidden className="text-border">|</span> {dict.bodyType[model.bodyType]} <span aria-hidden className="text-border">|</span> {fill(c.trims, { n: model.trims.length })}
      </p>
      <div className="mt-auto border-t border-border pt-3">
        <PriceLine prefix={c.perMonth} value={lowestFee(model)} lang={lang} note={c.from} />
      </div>
    </CardFrame>
  );
}
