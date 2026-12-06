import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarArt } from "@/components/car-art";
import { CarCard, statusStyle } from "@/components/car-card";
import { ShareSaveButtons } from "@/components/detail/actions";
import { HintToggle } from "@/components/detail/hint-toggle";
import { QuoteConfig } from "@/components/detail/quote-config";
import { QuoteProvider } from "@/components/detail/quote-context";
import { QuoteDialog } from "@/components/detail/quote-dialog";
import { MobileQuoteBar, QuotePanel } from "@/components/detail/quote-panel";
import { QuickMenu, TrackView } from "@/components/detail/quick-menu";
import { SectionNav } from "@/components/detail/section-nav";
import { BasicInfo, Care, Insurance, Inspection, Options, Section, SpecSheet } from "@/components/detail/sections";
import { RecordSheet } from "@/components/record-sheet";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fill, getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
import { conditionSummary } from "@/lib/condition";
import { getCar, getCars, getSimilarCars, getTerms } from "@/lib/data";

// The whole page is built from the car id (and every id is prerendered below), so there is no shared
// App Shell to prefetch. Without this, `next dev` flags `params` read outside Suspense.
export const instant = false;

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
  const [terms, similar, all] = await Promise.all([getTerms(), getSimilarCars(car), getCars()]);
  const dict = getDictionary(lang);
  const d = dict.detail;
  const n = (v: number) => v.toLocaleString(lang);
  const { accidents, panelWork } = conditionSummary(car);
  const name = `${car.brand[lang]} ${car.model[lang]}`;
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <QuoteProvider car={car} lang={lang} dict={dict} terms={terms}>
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-28 pt-6 lg:pb-20">
          <Link href={`/${lang}/cars`} className="text-sm font-semibold text-muted-foreground hover:text-primary">‹ {d.back}</Link>

          <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22.5rem] xl:gap-10">
            <div className="min-w-0">
              <header>
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div className="min-w-0">
                    <span className={`rounded px-2.5 py-1 text-xs font-bold ${statusStyle[car.status]}`}>{dict.status[car.status]}</span>
                    <p className="mt-3 text-sm font-medium text-muted-foreground">{car.brand[lang]} · {car.year}</p>
                    <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-3xl">{car.model[lang]}</h1>
                    <p className="text-muted-foreground">{car.trim[lang]}</p>
                  </div>
                  <p className="tnum text-right">
                    <span className="block text-xs text-muted-foreground">{d.listedFee}</span>
                    <span className="text-sm font-semibold">{dict.card.perMonth} </span>
                    <span className="text-3xl font-extrabold tracking-tight text-primary">{n(car.monthlyFeeKrw)}</span>
                    <span className="text-sm font-semibold"> {dict.card.won}</span>
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                  {accidents === 0 ? (
                    <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">{dict.card.noAccident}</span>
                  ) : (
                    <span className="rounded bg-amber-50 px-2 py-1 text-amber-900">{fill(dict.card.accident, { n: accidents })}</span>
                  )}
                  {panelWork > 0 && <span className="rounded bg-secondary px-2 py-1 text-brand-deep">{fill(dict.card.panel, { n: panelWork })}</span>}
                  {accidents === 0 && <HintToggle label={d.hints.open} text={d.hints.noAccident} />}
                </div>
                <div className="mt-4"><ShareSaveButtons id={car.id} title={name} labels={d.actions} /></div>
                {car.status !== "available" && (
                  <p className="mt-4 rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-950">
                    {d.notice[car.status]} <a href="#similar" className="font-bold underline">{d.notice.similar}</a>
                  </p>
                )}
              </header>

              <figure className="mt-6">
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

              <div className="mt-6">
                <SectionNav dict={dict} />
                <BasicInfo car={car} lang={lang} dict={dict} />
                <Options car={car} lang={lang} dict={dict} />
                <SpecSheet car={car} lang={lang} dict={dict} />
                <Care car={car} lang={lang} dict={dict} />
                <Inspection car={car} lang={lang} dict={dict} />
                <Insurance car={car} lang={lang} dict={dict} />
                <Section id="contract" title={dict.quote.config.title}><QuoteConfig /></Section>
                <Section id="record" title={d.record}><RecordSheet car={car} lang={lang} dict={dict} caption={d.record} /></Section>
              </div>
            </div>

            <aside aria-label={dict.quote.title} className="hidden lg:sticky lg:top-24 lg:block"><QuotePanel /></aside>
          </div>

          <div className="mt-6">
            <Section id="similar" title={d.similar.title}>
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {similar.map((c) => <CarCard key={c.id} car={c} lang={lang} dict={dict} />)}
              </ul>
            </Section>
          </div>
        </main>
        <MobileQuoteBar />
        <QuoteDialog />
      </QuoteProvider>
      <QuickMenu lang={lang} cars={all.map((c) => ({ id: c.id, name: `${c.brand[lang]} ${c.model[lang]}` }))} labels={dict.quick} />
      <TrackView id={car.id} />
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
