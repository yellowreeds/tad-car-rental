import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getCars } from "@/lib/data";

export default async function AdminPage({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const cars = await getCars();
  const count = (s: keyof typeof dict.status) => cars.filter((c) => c.status === s).length;
  return (
    <>
      <SiteHeader lang={lang} dict={dict} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <h1 className="text-2xl font-bold">{dict.admin.title}</h1>
        <dl className="mt-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border p-4"><dt className="text-sm text-muted-foreground">{dict.admin.total}</dt><dd className="text-2xl font-bold">{cars.length}</dd></div>
          {(["available", "rented", "maintenance"] as const).map((s) => (
            <div key={s} className="rounded-xl border p-4"><dt className="text-sm text-muted-foreground">{dict.status[s]}</dt><dd className="text-2xl font-bold">{count(s)}</dd></div>
          ))}
        </dl>
        <p className="mt-8 text-muted-foreground">{dict.admin.placeholder}</p>
      </main>
    </>
  );
}
