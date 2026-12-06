import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CarCard } from "@/components/car-card";
import { CarFilters } from "@/components/car-filters";
import { Hero } from "@/components/hero";
import { RecordShowcase } from "@/components/record-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fill, getDictionary, hasLocale, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { getCar, getCars } from "@/lib/data";
import { filtersSchema } from "@/lib/schema";

async function Browse({ lang, dict, searchParams }: { lang: Locale; dict: Dictionary; searchParams: PageProps<"/[lang]">["searchParams"] }) {
  const filters = filtersSchema.parse(await searchParams);
  const cars = await getCars(filters);
  return (
    <>
      <div id="cars" className="mb-8 flex scroll-mt-20 items-end justify-between gap-4">
        <h2 className="t-section text-brand-ink">{dict.results.title}</h2>
        <p className="text-sm font-medium text-brand-ink/65">{fill(dict.results.count, { count: cars.length })}</p>
      </div>
      <CarFilters lang={lang} dict={dict} values={filters} />
      <section aria-label={dict.results.title} className="results mt-8">
        {cars.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((c) => (
              <CarCard key={c.id} car={c} lang={lang} dict={dict} />
            ))}
          </ul>
        ) : (
          <p className="rounded-[28px] border border-dashed border-input p-12 text-center text-brand-ink/65">{dict.results.empty}</p>
        )}
      </section>
    </>
  );
}

export default async function Home({ params, searchParams }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const sample = await getCar("c001");
  const count = (await getCars()).length;
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="flex-1">
        <Hero lang={lang} dict={dict} count={count} />
        <div className="mx-auto max-w-7xl px-4 py-24">
          <Suspense fallback={<div className="h-56 animate-pulse rounded-[28px] bg-muted" />}>
            <Browse lang={lang} dict={dict} searchParams={searchParams} />
          </Suspense>
        </div>
        {sample && <RecordShowcase car={sample} lang={lang} dict={dict} />}
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
