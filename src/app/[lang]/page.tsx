import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CarCard } from "@/components/car-card";
import { CarFilters } from "@/components/car-filters";
import { SiteHeader } from "@/components/site-header";
import { fill, getDictionary, hasLocale, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { getCars } from "@/lib/data";
import { filtersSchema } from "@/lib/schema";

async function Browse({ lang, dict, searchParams }: { lang: Locale; dict: Dictionary; searchParams: PageProps<"/[lang]">["searchParams"] }) {
  const filters = filtersSchema.parse(await searchParams);
  const cars = await getCars(filters);
  return (
    <>
      <CarFilters lang={lang} dict={dict} values={filters} />
      <section id="results" className="mt-8 scroll-mt-4">
        <p className="mb-4 text-sm text-muted-foreground">{fill(dict.results.count, { count: cars.length })}</p>
        {cars.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((c) => (
              <CarCard key={c.id} car={c} lang={lang} dict={dict} />
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">{dict.results.empty}</p>
        )}
      </section>
    </>
  );
}

export default async function Home({ params, searchParams }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main className="flex-1">
        <section className="bg-primary/5 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{dict.hero.title}</h1>
            <p className="mt-3 max-w-2xl text-slate-600">{dict.hero.subtitle}</p>
          </div>
        </section>
        <div className="mx-auto -mt-6 max-w-6xl px-4 pb-16">
          <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-muted" />}>
            <Browse lang={lang} dict={dict} searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
    </>
  );
}
