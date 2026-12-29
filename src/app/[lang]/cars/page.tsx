import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CarBrowser } from "@/components/car-browser";
import { CarCard } from "@/components/car-card";
import { CategoryTabs } from "@/components/category-tabs";
import { CommercialCard } from "@/components/commercial-card";
import { ConsultButton } from "@/components/quick-quote";
import { ModelCard } from "@/components/model-card";
import { PromoBand } from "@/components/promo-band";
import { RecordShowcase } from "@/components/record-showcase";
import { getDictionary, hasLocale, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { getBrands, getCar, getCars, getCommercials, getModels } from "@/lib/data";
import { filtersSchema } from "@/lib/schema";
import { alternates } from "@/lib/seo";

async function Browse({ lang, dict, searchParams }: { lang: Locale; dict: Dictionary; searchParams: PageProps<"/[lang]/cars">["searchParams"] }) {
  const filters = filtersSchema.parse(await searchParams);
  const category = filters.category ?? "used";
  const brands = await getBrands(category, filters.origin);
  const title = [dict.path[category], filters.origin && dict.origin[filters.origin]].filter(Boolean).join(" · ");
  const cards =
    category === "new"
      ? (await getModels(filters)).map((m, i) => <ModelCard key={m.id} model={m} lang={lang} dict={dict} priority={i < 3} index={i} />)
      : category === "commercial"
        ? (await getCommercials(filters)).map((v, i) => <CommercialCard key={v.id} vehicle={v} lang={lang} dict={dict} priority={i < 3} index={i} />)
        : (await getCars(filters)).map((c, i) => <CarCard key={c.id} car={c} lang={lang} dict={dict} priority={i < 3} index={i} />);
  // The history banner and record sample are about used cars, so only that category shows them.
  const sample = category === "used" ? await getCar("c001") : undefined;
  return (
    <>
      {sample && (
        <div className="mx-auto max-w-7xl px-4 pt-6">
          <PromoBand lang={lang} dict={dict} car={sample} />
        </div>
      )}
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8">
        <CategoryTabs lang={lang} dict={dict} current={category} />
        <h1 id="cars" className="mb-5 scroll-mt-24 t-h2 text-brand-ink">{title}</h1>
        {category === "commercial" && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-brand-cream p-5">
            <p className="max-w-2xl text-brand-ink/90">{dict.results.commercialNote}</p>
            <ConsultButton kind="commercial" className="btn shrink-0">{dict.picker.consult}</ConsultButton>
          </div>
        )}
        <CarBrowser lang={lang} dict={dict} category={category} values={filters} brands={brands} count={cards.length}>
          <section aria-label={title} className="results">
            {cards.length ? (
              <ul className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">{cards}</ul>
            ) : (
              <div className="rounded-lg border border-dashed border-input p-12 text-center text-muted-foreground">
                <p>{dict.results.empty}</p>
                <p className="mt-2">
                  {dict.results.emptyCall} <a href="tel:15226373" className="tnum font-bold text-primary underline">1522-6373</a>
                </p>
              </div>
            )}
          </section>
        </CarBrowser>
      </div>
      {sample && <RecordShowcase car={sample} lang={lang} dict={dict} />}
    </>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cars">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates(lang, "/cars") };
}

export default async function CarsPage({ params, searchParams }: PageProps<"/[lang]/cars">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <>
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><div className="h-96 animate-pulse rounded-lg bg-muted" /></div>}>
          <Browse lang={lang} dict={dict} searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
