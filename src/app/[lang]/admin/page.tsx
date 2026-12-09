import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getCars, getCommercials } from "@/lib/data";

// No login yet: keep it out of search results and off the public pages until it has one.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminPage({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  // Everything TAD runs on the road: fleet cars and commercial vehicles (new-car models are not physical yet).
  const cars = [...(await getCars()), ...(await getCommercials())];
  const count = (s: keyof typeof dict.status) => cars.filter((c) => c.status === s).length;
  const stats = [
    [dict.admin.total, cars.length],
    ...(["available", "rented", "maintenance", "sold"] as const).map((s) => [dict.status[s], count(s)] as const),
  ];
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">{dict.admin.title}</h1>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-lg border border-border bg-card p-5">
              <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
              <dd className="tnum text-4xl font-bold tracking-tight text-primary">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-muted-foreground">{dict.admin.placeholder}</p>
      </main>
      <SiteFooter lang={lang} dict={dict} />
    </>
  );
}
