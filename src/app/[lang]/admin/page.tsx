import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getCars } from "@/lib/data";

export default async function AdminPage({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const cars = await getCars();
  const count = (s: keyof typeof dict.status) => cars.filter((c) => c.status === s).length;
  const stats = [
    [dict.admin.total, cars.length],
    ...(["available", "rented", "maintenance"] as const).map((s) => [dict.status[s], count(s)] as const),
  ];
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <h1 className="t-section text-brand-ink">{dict.admin.title}</h1>
        <dl className="mt-6 grid gap-4 sm:grid-cols-4">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-[28px] bg-card p-6 shadow-[0_1px_2px_rgb(18_22_58/0.05),0_10px_30px_-14px_rgb(18_22_58/0.2)]">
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
