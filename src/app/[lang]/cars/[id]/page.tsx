import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/dictionaries";
import { alternates } from "@/lib/seo";
import { getCar, getCars, getCommercial, getCommercials, getModel, getModels } from "@/lib/data";
import { CarDetail } from "./car-detail";
import { CommercialDetail } from "./commercial-detail";
import { ModelDetail } from "./model-detail";

// The whole page is built from the id (and every id is prerendered below), so there is no shared
// App Shell to prefetch. Without this, `next dev` flags `params` read outside Suspense.
export const instant = false;

export async function generateStaticParams() {
  const ids = [...(await getCars()), ...(await getModels()), ...(await getCommercials())].map((x) => x.id);
  return locales.flatMap((lang) => ids.map((id) => ({ lang, id })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cars/[id]">): Promise<Metadata> {
  const { lang, id } = await params;
  const item = hasLocale(lang) && ((await getCar(id)) ?? (await getModel(id)) ?? (await getCommercial(id)));
  return item ? { title: `${item.brand[lang]} ${item.model[lang]} · TAD`, alternates: alternates(lang, `/cars/${id}`) } : {};
}

// One route for every category: the id says which kind of page to build (c = fleet car, n = new-car model, t = commercial vehicle).
export default async function DetailPage({ params }: PageProps<"/[lang]/cars/[id]">) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();
  const car = await getCar(id);
  if (car) return <CarDetail car={car} lang={lang} />;
  const model = await getModel(id);
  if (model) return <ModelDetail model={model} lang={lang} />;
  const vehicle = await getCommercial(id);
  if (vehicle) return <CommercialDetail vehicle={vehicle} lang={lang} />;
  notFound();
}
