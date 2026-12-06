import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { panelIds, type Car } from "@/lib/schema";
import { RecordSheet } from "../record-sheet";

const th = "bg-muted px-3 py-2 text-left text-sm font-semibold text-muted-foreground";
const td = "px-3 py-2 text-sm font-semibold";

// The full record behind "view the full inspection record": basic info, every panel, the dated history, the note.
export function InspectionRecord({ car, lang, dict }: { car: Car; lang: Locale; dict: Dictionary }) {
  const d = dict.detail;
  const r = d.recordDialog;
  const n = (v: number) => v.toLocaleString(lang);
  const basic: [string, string][] = [
    [d.labels.plate, car.plate],
    [d.labels.year, String(car.year)],
    [d.labels.firstRegistered, car.spec.firstRegistered],
    [d.labels.mileage, fill(dict.card.km, { km: n(car.mileageKm) })],
    [d.labels.fuel, dict.fuel[car.fuel]],
    [d.labels.engine, car.spec.engineCc ? `${n(car.spec.engineCc)}cc` : d.electric],
    [d.labels.transmission, d.transmission[car.spec.transmission]],
    [r.inspectedOn, car.inspection.inspectedOn],
  ];
  const i = d.inspection;
  return (
    <div className="mt-5 space-y-8">
      <section aria-labelledby="rec-basic">
        <h3 id="rec-basic" className="mb-2 font-bold">{r.basic}</h3>
        <table className="tnum w-full border border-border">
          <tbody className="divide-y divide-border">
            {basic.map(([k, v]) => <tr key={k}><th scope="row" className={`${th} w-2/5`}>{k}</th><td className={td}>{v}</td></tr>)}
          </tbody>
        </table>
      </section>
      <section aria-labelledby="rec-panels">
        <h3 id="rec-panels" className="mb-2 font-bold">{r.panels}</h3>
        <table className="w-full border border-border">
          <thead><tr><th scope="col" className={th}>{i.exterior}</th><th scope="col" className={th}>{i.title}</th></tr></thead>
          <tbody className="divide-y divide-border">
            {panelIds.map((id) => {
              const s = car.inspection.exterior[id];
              return <tr key={id}><th scope="row" className="px-3 py-2 text-left text-sm font-normal">{dict.panels[id]}</th><td className={`${td} ${s ? "text-brand-magenta" : "text-muted-foreground"}`}>{s ? (s === "replaced" ? i.replaced : i.sheetMetal) : "—"}</td></tr>;
            })}
            <tr><th scope="row" className="px-3 py-2 text-left text-sm font-bold">{i.frame}</th><td className={td}>{i.sheetMetal} {fill(i.count, { n: car.inspection.frame.sheetMetal })} · {i.replaced} {fill(i.count, { n: car.inspection.frame.replaced })}</td></tr>
          </tbody>
        </table>
      </section>
      <section aria-labelledby="rec-history">
        <h3 id="rec-history" className="mb-2 font-bold">{r.history}</h3>
        <RecordSheet car={car} lang={lang} dict={dict} caption={d.record} />
      </section>
      <section aria-labelledby="rec-opinion">
        <h3 id="rec-opinion" className="mb-2 font-bold">{r.opinion}</h3>
        <p className="rounded-md border border-border p-4 text-sm">{car.inspection.opinion?.[lang] ?? r.noOpinion}</p>
      </section>
      <p className="text-xs text-muted-foreground">{r.sample}</p>
    </div>
  );
}
