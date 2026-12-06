import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CarArt } from "@/components/car-art";
import { statusStyle } from "@/components/car-card";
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
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-20 pt-6">
        <Link href={`/${lang}/cars`} className="text-sm font-semibold text-muted-foreground hover:text-primary">‹ {d.back}</Link>

        <div className="mt-4 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
          <figure>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted">
              {car.photo ? (
                <Image src={car.photo.file} alt={`${car.brand[lang]} ${car.model[lang]}`} fill priority sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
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

          <div className="rounded-lg border border-border bg-card p-6">
            <span className={`rounded px-2.5 py-1 text-xs font-bold ${statusStyle[car.status]}`}>{dict.status[car.status]}</span>
            <p className="mt-4 text-sm font-medium text-muted-foreground">{car.brand[lang]} · {car.year}</p>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-brand-ink sm:text-3xl">{car.model[lang]}</h1>
            <p className="text-muted-foreground">{car.trim[lang]}</p>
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
        </div>

        <section className="mt-14" aria-labelledby="specs">
          <h2 id="specs" className="text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl">{d.specs}</h2>
          <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border py-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="tnum text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14" aria-labelledby="record">
          <h2 id="record" className="mb-4 text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl">{d.record}</h2>
          <RecordSheet car={car} lang={lang} dict={dict} caption={d.record} />
        </section>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
