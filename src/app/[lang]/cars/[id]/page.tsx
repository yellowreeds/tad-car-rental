import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarArt } from "@/components/car-art";
import { statusDot } from "@/components/car-card";
import { RecordSheet } from "@/components/record-sheet";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fill, getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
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
  const specs: [string, string][] = [
    [d.labels.plate, car.plate],
    [d.labels.year, String(car.year)],
    [d.labels.mileage, fill(dict.card.km, { km: n(car.mileageKm) })],
    [d.labels.fuel, dict.fuel[car.fuel]],
    [d.labels.bodyType, dict.bodyType[car.bodyType]],
    [d.labels.color, car.color[lang]],
    [d.labels.location, car.location.region[lang]],
    [d.labels.priceNew, `₩${n(car.priceNewKrw)}`],
  ];
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-8">
        <Link href={`/${lang}#cars`} className="link-arrow !text-brand-ink/70 [&::after]:hidden before:mr-1 before:text-xl before:content-['‹']">{d.back}</Link>

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[7fr_5fr]">
          <div className="rise rounded-[32px] bg-gradient-to-b from-[#faf8f2] to-[#ebe6d9] px-6 pb-4 pt-16 sm:px-12">
            <CarArt car={car} reflect className="w-full" />
          </div>
          <div className="rise [animation-delay:120ms]">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <span aria-hidden className={`size-2 rounded-full ${statusDot[car.status]}`} />
              {dict.status[car.status]}
            </p>
            <p className="mt-4 text-brand-ink/65">{car.brand[lang]}</p>
            <h1 className="t-section mt-1 text-brand-ink">{car.model[lang]}</h1>
            <p className="t-lead mt-2 text-brand-ink/75">{car.trim[lang]}</p>
            <p className="tnum mt-8 flex items-baseline gap-2">
              <span className="text-brand-ink/65">{dict.card.perMonth}</span>
              <span className="text-5xl font-bold tracking-tight text-primary">{n(car.monthlyFeeKrw)}</span>
              <span className="text-brand-ink/65">{dict.card.won}</span>
            </p>
            <a href="tel:15226373" className="btn mt-6">{dict.cta.consult}</a>
          </div>
        </div>

        <section className="mt-20" aria-labelledby="specs">
          <h2 id="specs" className="t-section text-brand-ink">{d.specs}</h2>
          <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border py-4">
                <dt className="text-brand-ink/65">{k}</dt>
                <dd className="tnum text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-20" aria-labelledby="record">
          <h2 id="record" className="t-section mb-8 text-brand-ink">{d.record}</h2>
          <RecordSheet car={car} lang={lang} dict={dict} caption={d.record} />
        </section>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
