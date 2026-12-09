import type { MetadataRoute } from "next";
import { getCars, getCommercials, getModels } from "@/lib/data";
import { categories } from "@/lib/schema";
import { SITE } from "@/lib/seo";

// Every public page in both languages, each pointing at its other-language twin.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ids = [...(await getCars()), ...(await getModels()), ...(await getCommercials())].map((x) => x.id);
  const paths = ["", "/cars", ...categories.map((c) => `/cars?category=${c}`), "/credits", ...ids.map((id) => `/cars/${id}`)];
  return paths.flatMap((path) =>
    (["ko", "en"] as const).map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      alternates: { languages: { ko: `${SITE}/ko${path}`, en: `${SITE}/en${path}` } },
    })),
  );
}
