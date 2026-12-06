import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";
import { RecordSheet } from "./record-sheet";

export function RecordShowcase({ car, lang, dict, cta }: { car: Car; lang: Locale; dict: Dictionary; cta?: { href: string; label: string } }) {
  const r = dict.record;
  return (
    <section id="record" className="scroll-mt-16 border-t border-border bg-muted">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[5fr_6fr]">
        <div>
          <h2 className="max-w-md text-balance text-2xl font-extrabold leading-snug tracking-tight text-brand-ink sm:text-3xl">{r.title}</h2>
          <p className="mt-4 max-w-md leading-relaxed text-brand-ink/80">{r.body}</p>
          <a href={cta?.href ?? "tel:15226373"} className="btn mt-6">{cta?.label ?? r.cta}</a>
        </div>
        <RecordSheet car={car} lang={lang} dict={dict} caption={r.sample} />
      </div>
    </section>
  );
}
