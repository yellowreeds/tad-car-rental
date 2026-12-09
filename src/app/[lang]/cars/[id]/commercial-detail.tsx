import Image from "next/image";
import { ViewTransition } from "react";
import Link from "next/link";
import { CommercialCard } from "@/components/commercial-card";
import { statusStyle } from "@/components/car-card";
import { PriceLine } from "@/components/car-card";
import { ShareSaveButtons } from "@/components/detail/actions";
import { QuickMenu, TrackView } from "@/components/detail/quick-menu";
import { Section } from "@/components/detail/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fill, getDictionary, type Locale } from "@/i18n/dictionaries";
import { getCars, getCommercials, getModels, getSimilarCommercials } from "@/lib/data";
import type { CommercialVehicle } from "@/lib/schema";

// A commercial vehicle: one specific vehicle with its commercial specs and a monthly fee and/or a sale price.
// No quote calculator (TAD has not given pricing rules for these) and no car inspection record: price and call button.
export async function CommercialDetail({ vehicle: v, lang }: { vehicle: CommercialVehicle; lang: Locale }) {
  const [similar, cars, models, commercials] = await Promise.all([getSimilarCommercials(v), getCars(), getModels(), getCommercials()]);
  const dict = getDictionary(lang);
  const d = dict.detail;
  const c = d.commercial;
  const n = (x: number) => x.toLocaleString(lang);
  const name = `${v.brand[lang]} ${v.model[lang]}`;
  const rows: [string, string][] = [
    [d.labels.plate, v.plate],
    [d.labels.year, String(v.year)],
    [c.type, dict.vehicleType[v.vehicleType]],
    ...(v.tonnage !== undefined ? ([[c.tonnage, fill(c.tonnageValue, { t: v.tonnage })]] as [string, string][]) : []),
    [c.cargoBox, v.cargoBox[lang]],
    [c.axles, fill(c.axlesValue, { n: v.axles })],
    [d.labels.mileage, fill(dict.card.km, { km: n(v.mileageKm) })],
    [d.labels.fuel, dict.fuel[v.fuel]],
    [d.labels.location, v.location.region[lang]],
  ];
  const prices = (
    <div className="space-y-1">
      {v.monthlyFeeKrw !== undefined && <PriceLine prefix={dict.card.perMonth} value={v.monthlyFeeKrw} lang={lang} />}
      {v.salePriceKrw !== undefined && <PriceLine prefix="" value={v.salePriceKrw} lang={lang} label={dict.card.salePrice} />}
    </div>
  );
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-28 pt-6 lg:pb-20">
        <Link href={`/${lang}/cars?category=commercial`} className="text-sm font-semibold text-muted-foreground hover:text-primary">‹ {c.back}</Link>

        <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22.5rem] xl:gap-10">
          <div className="min-w-0">
            <header>
              <span className={`rounded px-2.5 py-1 text-xs font-bold ${statusStyle[v.status]}`}>{dict.status[v.status]}</span>
              <p className="mt-3 text-sm font-medium text-muted-foreground">{v.brand[lang]} · {v.year}</p>
              <h1 className="t-h1 mt-1 text-brand-ink">{v.model[lang]}</h1>
              <p className="text-muted-foreground">{v.trim[lang]}</p>
              <div className="mt-4"><ShareSaveButtons id={v.id} title={name} labels={d.actions} /></div>
              {v.status !== "available" && (
                <p className="mt-4 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-950">
                  {d.notice[v.status]} <a href="#similar" className="font-bold underline">{d.notice.similar}</a>
                </p>
              )}
            </header>

            <figure className="mt-6">
              <ViewTransition name={`v-${v.id}`} share="morph" default="none">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted">
                {v.photo && <Image src={v.photo.file} alt={name} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />}
              </div>
              </ViewTransition>
              {v.photo && (
                <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {dict.photo.note} {dict.photo.credit}: {v.photo.attribution}.{" "}
                  <a href={v.photo.source} className="underline hover:text-primary">{dict.credits.source}</a>
                </figcaption>
              )}
            </figure>

            <div className="mt-6">
              <Section id="spec" title={d.specs}>
                <dl className="grid divide-y divide-border border-y border-border sm:grid-cols-2 sm:gap-x-10">
                  {rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="tnum font-semibold text-brand-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
            </div>
          </div>

          <aside aria-label={dict.cta.consult} className="hidden rounded-lg border border-border bg-card p-5 lg:sticky lg:top-24 lg:block">
            {prices}
            <a href="tel:15226373" className="btn mt-5 w-full !h-12">{dict.cta.consult} · <span className="tnum">1522-6373</span></a>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{dict.quote.estimate}</p>
          </aside>
        </div>

        <div className="mt-6">
          <Section id="similar" title={c.similar}>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {similar.map((x, i) => <CommercialCard key={x.id} vehicle={x} lang={lang} dict={dict} index={i} />)}
            </ul>
          </Section>
        </div>
      </main>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card px-4 py-3 lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {prices}
          <a href="tel:15226373" className="btn !h-11 shrink-0">{dict.cta.consult}</a>
        </div>
      </div>
      <QuickMenu lang={lang} cars={[...cars, ...models, ...commercials].map((x) => ({ id: x.id, name: `${x.brand[lang]} ${x.model[lang]}` }))} labels={dict.quick} />
      <TrackView id={v.id} />
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
