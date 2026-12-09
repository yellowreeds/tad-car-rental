import Image from "next/image";
import Link from "next/link";
import { BrandPicker } from "@/components/brand-picker";
import { notFound } from "next/navigation";
import { RecordShowcase } from "@/components/record-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getCar, getCars, getCommercials, getModels } from "@/lib/data";
import { pickerRows } from "@/lib/picker";

export default async function Landing({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const l = dict.landing;
  const [hero, sample, cars, models, commercial] = await Promise.all([getCar("c008"), getCar("c001"), getCars(), getModels(), getCommercials()]);
  const carsHref = `/${lang}/cars`;
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="flex-1">
        {/* Hero: the card's blue half, with a real car cut by the magenta ribbon. */}
        <section className="on-dark relative overflow-hidden bg-brand-blue text-white">
          <div className="mx-auto flex max-w-7xl items-center px-4 py-12 md:min-h-[34rem] md:pb-28 md:pt-14">
            <div className="relative z-10 max-w-xl">
              <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight [text-wrap:balance] sm:text-5xl lg:text-[3.5rem]">{l.title}</h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">{l.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={carsHref} className="btn !h-12 !px-7">{l.browse}</Link>
                <a href="tel:15226373" className="btn btn-ghost !h-12 !px-7 tnum">{l.call}</a>
              </div>
            </div>
          </div>
          {hero?.photo && (
            <>
              <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[52%] bg-brand-magenta [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] md:block" />
              <div className="absolute inset-y-0 right-0 hidden w-[52%] [clip-path:polygon(22%_0,100%_0,100%_100%,4%_100%)] md:block">
                <Image src={hero.photo.file} alt={`${hero.brand[lang]} ${hero.model[lang]}`} fill priority sizes="52vw" className="object-cover object-[55%_50%]" />
              </div>
              <div className="relative aspect-[16/10] border-t-8 border-brand-magenta md:hidden">
                <Image src={hero.photo.file} alt={`${hero.brand[lang]} ${hero.model[lang]}`} fill priority sizes="100vw" className="object-cover" />
              </div>
            </>
          )}
        </section>

        <div className="relative z-20 mx-auto -mt-6 max-w-7xl px-4 md:-mt-20">
          <BrandPicker lang={lang} dict={dict} rows={pickerRows(cars, models, commercial)} />
        </div>

        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-brand-ink [text-wrap:balance] sm:text-3xl">{l.aboutTitle}</h2>
          <dl className="divide-y divide-border border-y border-border">
            {l.facts.map((f) => (
              <div key={f.t} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="text-lg font-bold text-brand-ink">{f.t}</dt>
                <dd className="leading-relaxed text-brand-ink/80">{f.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        {sample && <RecordShowcase car={sample} lang={lang} dict={dict} cta={{ href: carsHref, label: l.browse }} />}

        <section className="border-t border-border">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">{l.ctaTitle}</h2>
              <p className="mt-2 max-w-xl text-brand-ink/80">{l.ctaBody}</p>
            </div>
            <Link href={carsHref} className="btn !h-12 shrink-0 !px-8">{l.browse}</Link>
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
