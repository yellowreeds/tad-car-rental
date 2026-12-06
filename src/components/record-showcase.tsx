import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";
import { RecordSheet } from "./record-sheet";

export function RecordShowcase({ car, lang, dict }: { car: Car; lang: Locale; dict: Dictionary }) {
  const r = dict.record;
  return (
    <section id="record" className="scroll-mt-14 bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-[5fr_6fr] lg:py-32">
        <div>
          <h2 className="t-section max-w-md text-brand-ink">{r.title}</h2>
          <p className="t-lead mt-5 max-w-md text-brand-ink/75">{r.body}</p>
          <a href="tel:15226373" className="btn mt-8">{r.cta}</a>
        </div>
        <RecordSheet car={car} lang={lang} dict={dict} caption={r.sample} />
      </div>
    </section>
  );
}
