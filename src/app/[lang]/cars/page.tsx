import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CarBrowser } from "@/components/car-browser";
import { CarCard } from "@/components/car-card";
import { PromoBand } from "@/components/promo-band";
import { RecordShowcase } from "@/components/record-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { getBrands, getCar, getCars } from "@/lib/data";
import { filtersSchema } from "@/lib/schema";

async function Browse({ lang, dict, searchParams }: { lang: Locale; dict: Dictionary; searchParams: PageProps<"/[lang]/cars">["searchParams"] }) {
  const filters = filtersSchema.parse(await searchParams);
  const [cars, brands] = await Promise.all([getCars(filters), getBrands()]);
  return (
    <>
      <h1 id="cars" className="mb-5 scroll-mt-24 text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">{dict.results.title}</h1>
      <CarBrowser lang={lang} dict={dict} values={filters} brands={brands} count={cars.length}>
        <section aria-label={dict.results.title} className="results">
          {cars.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {cars.map((c, i) => (
                <CarCard key={c.id} car={c} lang={lang} dict={dict} priority={i < 3} />
              ))}
            </ul>
          ) : (
            <p className="rounded-lg border border-dashed border-input p-12 text-center text-muted-foreground">{dict.results.empty}</p>
          )}
        </section>
      </CarBrowser>
    </>
  );
}

export default async function CarsPage({ params, searchParams }: PageProps<"/[lang]/cars">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const sample = await getCar("c001");
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="flex-1">
        <div className="mx-auto max-w-7xl px-4 pt-6">
          <PromoBand lang={lang} dict={dict} car={sample} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-8">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-muted" />}>
            <Browse lang={lang} dict={dict} searchParams={searchParams} />
          </Suspense>
        </div>
        {sample && <RecordShowcase car={sample} lang={lang} dict={dict} />}
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
