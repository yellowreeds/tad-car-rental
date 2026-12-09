import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getCars, getCommercials, getModels } from "@/lib/data";

export default async function CreditsPage({ params }: PageProps<"/[lang]/credits">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const cars = [...(await getCars()), ...(await getModels()), ...(await getCommercials())].filter((c) => c.photo);
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">{dict.credits.title}</h1>
        <p className="mt-3 text-brand-ink/80">{dict.credits.body}</p>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {cars.map((c) => (
            <li key={c.id} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <span className="font-semibold">{c.brand[lang]} {c.model[lang]}</span>
              <span className="text-sm text-brand-ink/80">
                {c.photo!.attribution}.{" "}
                <a href={c.photo!.source} className="font-semibold text-primary underline">{dict.credits.source}</a>
                {c.photo!.licenseUrl && <> · <a href={c.photo!.licenseUrl} className="underline">{c.photo!.license}</a></>}
              </span>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
