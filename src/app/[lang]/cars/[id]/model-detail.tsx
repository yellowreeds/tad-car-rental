import Image from "next/image";
import { ViewTransition } from "react";
import Link from "next/link";
import { ModelCard } from "@/components/model-card";
import { ShareSaveButtons } from "@/components/detail/actions";
import { ModelQuoteProvider, TrimFee, TrimSelect } from "@/components/detail/model-trim";
import { QuoteConfig } from "@/components/detail/quote-config";
import { QuoteDialog } from "@/components/detail/quote-dialog";
import { MobileQuoteBar, QuotePanel } from "@/components/detail/quote-panel";
import { QuickMenu, TrackView } from "@/components/detail/quick-menu";
import { SectionNav } from "@/components/detail/section-nav";
import { Packages, Section, SpecSheet } from "@/components/detail/sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { fill, getDictionary, type Locale } from "@/i18n/dictionaries";
import { getCars, getModels, getSimilarModels, getTerms } from "@/lib/data";
import type { NewModel } from "@/lib/schema";

// A new-car model: a quote for a car that does not exist yet, so no condition, insurance or status sections.
export async function ModelDetail({ model, lang }: { model: NewModel; lang: Locale }) {
  const [terms, similar, cars, models] = await Promise.all([getTerms(), getSimilarModels(model), getCars(), getModels()]);
  const dict = getDictionary(lang);
  const d = dict.detail;
  const name = `${model.brand[lang]} ${model.model[lang]}`;
  const hasPackages = model.packages.length > 0;
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <ModelQuoteProvider model={model} lang={lang} dict={dict} terms={terms}>
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-28 pt-6 lg:pb-20">
          <Link href={`/${lang}/cars?category=new`} className="text-sm font-semibold text-muted-foreground hover:text-primary">‹ {dict.category.new}</Link>

          <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22.5rem] xl:gap-10">
            <div className="min-w-0">
              <header>
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div className="min-w-0">
                    <span className="rounded bg-brand-blue px-2.5 py-1 text-xs font-bold text-white">{fill(dict.card.delivery, { n: model.deliveryWeeks })}</span>
                    <p className="mt-3 text-sm font-medium text-muted-foreground">{model.brand[lang]} · {model.year}</p>
                    <h1 className="t-h1 mt-1 text-brand-ink">{model.model[lang]}</h1>
                    <TrimSelect trims={model.trims} lang={lang} label={d.model.trim} />
                  </div>
                  <TrimFee lang={lang} dict={dict} />
                </div>
                <p className="mt-4 rounded-md bg-secondary px-4 py-3 text-sm text-brand-deep">{d.model.note} {d.model.deliveryNote}</p>
                <div className="mt-4"><ShareSaveButtons id={model.id} title={name} labels={d.actions} /></div>
              </header>

              <figure className="mt-6">
                <ViewTransition name={`v-${model.id}`} share="morph" default="none">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-muted">
                  {model.photo && <Image src={model.photo.file} alt={name} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />}
                </div>
              </ViewTransition>
                {model.photo && (
                  <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {dict.photo.note} {dict.photo.credit}: {model.photo.attribution}.{" "}
                    <a href={model.photo.source} className="underline hover:text-primary">{dict.credits.source}</a>
                  </figcaption>
                )}
              </figure>

              <div className="mt-6">
                <SectionNav dict={dict} only={hasPackages ? ["options", "spec", "contract", "similar"] : ["spec", "contract", "similar"]} />
                {hasPackages && <Section id="options" title={d.options.title}><Packages packages={model.packages} lang={lang} dict={dict} /></Section>}
                <SpecSheet car={model} lang={lang} dict={dict} />
                <Section id="contract" title={dict.quote.config.title}><QuoteConfig /></Section>
              </div>
            </div>

            <aside aria-label={dict.quote.title} className="hidden lg:sticky lg:top-24 lg:block"><QuotePanel /></aside>
          </div>

          <div className="mt-6">
            <Section id="similar" title={d.model.similar}>
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {similar.map((m, i) => <ModelCard key={m.id} model={m} lang={lang} dict={dict} index={i} />)}
              </ul>
            </Section>
          </div>
        </main>
        <MobileQuoteBar />
        <QuoteDialog />
      </ModelQuoteProvider>
      <QuickMenu lang={lang} cars={[...cars, ...models].map((c) => ({ id: c.id, name: `${c.brand[lang]} ${c.model[lang]}` }))} labels={dict.quick} />
      <TrackView id={model.id} />
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
