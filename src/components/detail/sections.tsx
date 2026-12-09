import { Camera, CarFront, CreditCard, Flame, Gauge, MonitorUp, Navigation, Radar, Repeat, Sun, Waves, Wind, type LucideIcon } from "lucide-react";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { optionIds, panelIds, type Car } from "@/lib/schema";
import { HintToggle } from "./hint-toggle";
import { InspectionRecord } from "./inspection-record";
import { PanelDiagram } from "./panel-diagram";
import { RecordDialog } from "./record-dialog";

export function Section({ id, title, hint, children }: { id: string; title: string; hint?: { label: string; text: string }; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-36 border-t border-border py-10 first:border-0 first:pt-0">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <h2 id={`${id}-h`} className="text-xl font-extrabold tracking-tight text-brand-ink">{title}</h2>
        {hint && <HintToggle label={hint.label} text={hint.text} />}
      </div>
      {children}
    </section>
  );
}

type P = { car: Car; lang: Locale; dict: Dictionary };

export function BasicInfo({ car, lang, dict }: P) {
  const d = dict.detail;
  const n = (v: number) => v.toLocaleString(lang);
  const rows: [string, string][] = [
    [d.labels.plate, car.plate],
    [d.labels.firstRegistered, car.spec.firstRegistered],
    [d.labels.year, String(car.year)],
    [d.labels.mileage, fill(dict.card.km, { km: n(car.mileageKm) })],
    [d.labels.fuel, dict.fuel[car.fuel]],
    [d.labels.bodyType, dict.bodyType[car.bodyType]],
    [d.labels.engine, car.spec.engineCc ? `${n(car.spec.engineCc)}cc` : d.electric],
    [d.labels.transmission, d.transmission[car.spec.transmission]],
    [d.labels.drive, d.drive[car.spec.drive]],
    [d.labels.seats, fill(d.seats, { n: car.spec.seats })],
    [d.labels.color, car.color[lang]],
    [d.labels.interiorColor, car.spec.interiorColor[lang]],
    [d.labels.location, car.location.region[lang]],
    [d.labels.priceNew, `₩${n(car.priceNewKrw)}`],
  ];
  return (
    <Section id="basic" title={d.specs}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="text-sm text-muted-foreground">{k}</dt>
            <dd className="tnum font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

const optionIcon: Record<(typeof optionIds)[number], LucideIcon> = {
  navigation: Navigation, hipass: CreditCard, rearCamera: Camera, heatedSeat: Flame, ventilatedSeat: Wind,
  sunroof: Sun, smartCruise: Gauge, hud: MonitorUp, blindSpot: Radar,
};

// Fitted options are solid and coloured; missing ones are dashed and faint (and say so to screen readers).
export function Options({ car, lang, dict }: P) {
  const o = dict.detail.options;
  return (
    <Section id="options" title={o.title}>
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {optionIds.map((id) => {
          const Icon = optionIcon[id];
          const has = car.options.includes(id);
          return (
            <li
              key={id}
              className={`flex flex-col items-center gap-2 rounded-md border px-1 py-3 text-center text-xs font-semibold ${has ? "border-brand-blue/40 bg-secondary text-brand-deep" : "border-dashed border-input text-muted-foreground/70"}`}
            >
              <Icon className="size-6" aria-hidden />
              <span>{o[id]}</span>
              {!has && <span className="sr-only">({o.absent})</span>}
            </li>
          );
        })}
      </ul>
      <Packages packages={car.packages} lang={lang} dict={dict} />
    </Section>
  );
}

// Paid add-on packages with their total. Renders nothing when there are none.
export function Packages({ packages, lang, dict }: { packages: Car["packages"]; lang: Locale; dict: Dictionary }) {
  if (!packages.length) return null;
  return (
    <div className="mt-6 first:mt-0">
      <h3 className="mb-2 font-bold text-brand-ink">{fill(dict.detail.packagesTitle, { amount: packages.reduce((t, p) => t + p.priceKrw, 0).toLocaleString(lang) })}</h3>
      <ul className="divide-y divide-border rounded-md border border-border">
        {packages.map((p) => (
          <li key={p.en} className="flex justify-between gap-4 px-4 py-3 text-sm"><span>{p[lang]}</span><span className="tnum font-semibold">₩{p.priceKrw.toLocaleString(lang)}</span></li>
        ))}
      </ul>
    </div>
  );
}

// Amazoncar's spec sheet: the model's standard equipment, group by group.
export function SpecSheet({ car, lang, dict }: { car: Pick<Car, "specSheet">; lang: Locale; dict: Dictionary }) {
  const s = dict.detail.specSheet;
  return (
    <Section id="spec" title={s.title}>
      <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
        {car.specSheet.map((g) => (
          <div key={g.title.en}>
            <dt className="mb-1.5 font-bold text-brand-ink">{g.title[lang]}</dt>
            <dd><ul className="list-disc space-y-1 pl-5 text-sm text-brand-ink/85">{g.items.map((t) => <li key={t.en}>{t[lang]}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-muted-foreground">{s.placeholder}</p>
    </Section>
  );
}

export function Care({ car, lang, dict }: P) {
  const c = dict.detail.care;
  const rows: [string, string | null][] = [
    [c.oil, car.care.oilChanged],
    [c.acFilter, car.care.acFilterChanged],
    [c.battery, car.care.battery12v],
  ];
  const levels = ["good", "fresh", "veryFresh"] as const;
  return (
    <Section id="care" title={c.title}>
      <dl className="divide-y divide-border rounded-md border border-border">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-4 py-3">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="tnum font-semibold">{v ? fill(c.replaced, { date: v }) : c.none}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mb-3 mt-6 font-bold text-brand-ink">{c.tires}</h3>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {car.care.tires.map((t) => (
          <li key={t.pos} className="rounded-md border border-border p-3">
            <p className="text-sm text-muted-foreground">{c.positions[t.pos]}</p>
            <p className="tnum text-xl font-extrabold text-brand-ink">{t.mm.toFixed(1)}<span className="text-sm font-semibold"> mm</span></p>
            <div className="mt-1.5 h-1.5 rounded-full bg-muted" aria-hidden>
              <div className="h-full rounded-full bg-brand-blue" style={{ width: `${Math.min(100, (t.mm / 8) * 100)}%` }} />
            </div>
            <p className="tnum mt-1.5 text-xs text-muted-foreground">{fill(c.tireLeft, { km: `${t.kmLeft.toLocaleString(lang)}km` })}</p>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">{c.tireNote}</p>

      <h3 className="mb-3 mt-6 font-bold text-brand-ink">{c.air}</h3>
      <ol className="grid grid-cols-3 gap-1.5 text-center text-sm font-semibold">
        {levels.map((l) => (
          <li key={l} aria-current={car.care.airQuality === l ? "true" : undefined} className={`rounded py-2 ${car.care.airQuality === l ? "bg-brand-blue text-white" : "bg-muted text-muted-foreground"}`}>
            {c.levels[l]}
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Inspection({ car, lang, dict }: P) {
  const i = dict.detail.inspection;
  const exteriorSheet = Object.values(car.inspection.exterior).filter((v) => v === "sheet-metal").length;
  const exteriorReplaced = Object.values(car.inspection.exterior).filter((v) => v === "replaced").length;
  const changed = panelIds.filter((id) => car.inspection.exterior[id]);
  const count = (n: number) => fill(i.count, { n });
  const legend = (color: string, label: string, n: number) => (
    <li className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2"><span aria-hidden className={`size-3 rounded-sm ${color}`} />{label}</span>
      <span className="tnum font-bold">{count(n)}</span>
    </li>
  );
  return (
    <Section id="inspection" title={i.title} hint={{ label: dict.detail.hints.open, text: dict.detail.hints.inspection }}>
      <div className="grid items-center gap-6 sm:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,1fr)_minmax(0,18rem)]">
        <div className="text-center text-xs font-semibold text-muted-foreground">
          <p>{i.front}</p>
          <PanelDiagram exterior={car.inspection.exterior} className="mx-auto my-1 h-auto w-full" />
          <p>{i.rear}</p>
        </div>
        <div>
          <h3 className="mb-2 font-bold text-brand-ink">{i.exterior}</h3>
          <ul className="space-y-1.5 text-sm">
            {legend("bg-brand-blue", i.sheetMetal, exteriorSheet)}
            {legend("bg-brand-magenta", i.replaced, exteriorReplaced)}
          </ul>
          {changed.length ? (
            <ul className="mt-3 space-y-1 text-sm text-brand-ink/85">
              {changed.map((id) => (
                <li key={id}>{dict.panels[id]} · <span className="font-semibold">{car.inspection.exterior[id] === "replaced" ? i.replaced : i.sheetMetal}</span></li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">{i.clean}</p>
          )}
        </div>
        <div className="rounded-md border border-border p-4 sm:col-span-2 lg:col-span-1">
          <h3 className="mb-2 font-bold text-brand-ink">{i.frame}</h3>
          <ul className="space-y-1.5 text-sm">
            {legend("bg-brand-blue", i.sheetMetal, car.inspection.frame.sheetMetal)}
            {legend("bg-brand-magenta", i.replaced, car.inspection.frame.replaced)}
          </ul>
        </div>
      </div>
      <RecordDialog labels={{ open: dict.detail.recordDialog.open, title: dict.detail.recordDialog.title, print: dict.detail.recordDialog.print, close: dict.detail.recordDialog.close }}>
        <InspectionRecord car={car} lang={lang} dict={dict} />
      </RecordDialog>
    </Section>
  );
}

export function Insurance({ car, lang, dict }: P) {
  const s = dict.detail.insurance;
  const ins = car.insurance;
  const cell = (Icon: LucideIcon, label: string, value: string, sub?: string) => (
    <li className="flex flex-col items-center gap-1 px-2 py-4 text-center">
      <Icon className="size-7 text-primary" aria-hidden />
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-extrabold text-brand-ink">{value}</p>
      {sub && <p className="tnum text-xs text-muted-foreground">{sub}</p>}
    </li>
  );
  return (
    <Section id="insurance" title={s.title} hint={{ label: dict.detail.hints.open, text: dict.detail.hints.insurance }}>
      <ul className="grid grid-cols-3 divide-x divide-border rounded-md border border-border">
        {cell(CarFront, s.ownDamage, ins.ownDamageCount ? fill(s.times, { n: ins.ownDamageCount }) : s.none, ins.ownDamageCount ? fill(s.amount, { amount: ins.ownDamageAmountKrw.toLocaleString(lang) }) : undefined)}
        {cell(Waves, s.flood, ins.flood ? fill(s.times, { n: 1 }) : s.none)}
        {cell(Repeat, s.ownerChange, ins.ownerChanges ? fill(s.times, { n: ins.ownerChanges }) : s.none)}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{s.note}</p>
    </Section>
  );
}
