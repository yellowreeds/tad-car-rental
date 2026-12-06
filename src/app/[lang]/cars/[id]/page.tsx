import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarArt } from "@/components/car-art";
import { statusStyle } from "@/components/car-card";
import { BasicInfo, Care, Insurance, Inspection, Options } from "@/components/detail/sections";
import { RecordSheet } from "@/components/record-sheet";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickySummary } from "@/components/sticky-summary";
import { fill, getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
import { conditionSummary } from "@/lib/condition";
import { getCar, getCars } from "@/lib/data";

export async function generateStaticParams() {
  const cars = await getCars();
  return locales.flatMap((lang) => cars.map((c) => ({ lang, id: c.id })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cars/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const car = hasLocale(lang) && (await getCar(id));
  return car ? { title: `${car.brand[lang]} ${car.model[lang]} · TAD` } : {};
}

export default async function CarPage({ params }: PageProps<"/[lang]/cars/[id]">) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();
  const car = await getCar(id);
  if (!car) notFound();
  const dict = getDictionary(lang);
  const d = dict.detail;
  const n = (v: number) => v.toLocaleString(lang);
  const { accidents, panelWork } = conditionSummary(car);
  const fee = fill(`${dict.card.perMonth} {p}${dict.card.won}`, { p: n(car.monthlyFeeKrw) });
  const name = `${car.brand[lang]} ${car.model[lang]}`;
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <StickySummary name={`${name} ${car.trim[lang]}`} price={fee} cta={dict.cta.consult} watch="price-block" />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-6">
        <Link href={`/${lang}/cars`} className="text-sm font-semibold text-muted-foreground hover:text-primary">‹ {d.back}</Link>

        <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-10">
          {/* One photo for now: it stays in view while the details scroll. */}
          <figure className="lg:sticky lg:top-36">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted">
              {car.photo ? (
                <Image src={car.photo.file} alt={name} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
              ) : (
                <CarArt car={car} className="absolute inset-0 m-auto w-4/5" />
              )}
            </div>
            {car.photo && (
              <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {dict.photo.note} {dict.photo.credit}: {car.photo.attribution}.{" "}
                <a href={car.photo.source} className="underline hover:text-primary">{dict.credits.source}</a>
              </figcaption>
            )}
          </figure>

          <div className="min-w-0 divide-y divide-border">
            <div id="price-block" className="pb-7">
              <span className={`rounded px-2.5 py-1 text-xs font-bold ${statusStyle[car.status]}`}>{dict.status[car.status]}</span>
              <p className="mt-4 text-sm font-medium text-muted-foreground">{car.brand[lang]} · {car.year}</p>
              <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-3xl">{car.model[lang]}</h1>
              <p className="text-muted-foreground">{car.trim[lang]}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-semibold">
                {accidents === 0 ? (
                  <li className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">{dict.card.noAccident}</li>
                ) : (
                  <li className="rounded bg-amber-50 px-2 py-1 text-amber-900">{fill(dict.card.accident, { n: accidents })}</li>
                )}
                {panelWork > 0 && <li className="rounded bg-secondary px-2 py-1 text-brand-deep">{fill(dict.card.panel, { n: panelWork })}</li>}
              </ul>
              <div className="mt-5 rounded-md bg-muted p-4">
                <p className="text-sm font-semibold text-muted-foreground">{d.fee}</p>
                <p className="tnum flex items-baseline gap-1">
                  <span className="font-semibold">{dict.card.perMonth}</span>
                  <span className="text-4xl font-extrabold tracking-tight text-primary">{n(car.monthlyFeeKrw)}</span>
                  <span className="font-semibold">{dict.card.won}</span>
                </p>
              </div>
              <a href="tel:15226373" className="btn mt-4 w-full">{dict.cta.consult}</a>
            </div>
            <BasicInfo car={car} lang={lang} dict={dict} />
            <Options car={car} lang={lang} dict={dict} />
            <Care car={car} lang={lang} dict={dict} />
            <Inspection car={car} lang={lang} dict={dict} />
            <Insurance car={car} lang={lang} dict={dict} />
          </div>
        </div>

        <section className="mt-14" aria-labelledby="record">
          <h2 id="record" className="mb-4 text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl">{d.record}</h2>
          <RecordSheet car={car} lang={lang} dict={dict} caption={d.record} />
        </section>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
