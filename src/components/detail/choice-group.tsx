// Native radio inputs drawn as chips: keyboard and screen-reader friendly with no extra library.
export type Choice<T> = { value: T; label: string; sub?: string };

export function ChoiceGroup<T extends string | number>({ name, legend, options, value, onChange, className = "grid-cols-2 sm:grid-cols-4" }: {
  name: string; legend: string; options: Choice<T>[]; value: T; onChange: (v: T) => void; className?: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{legend}</legend>
      <div className={`grid gap-2 ${className}`}>
        {options.map((o) => (
          <label key={String(o.value)} className="cursor-pointer">
            <input type="radio" name={name} checked={value === o.value} onChange={() => onChange(o.value)} className="peer sr-only" />
            <span className="flex h-full min-h-12 flex-col items-center justify-center rounded-md border border-input px-2 py-2 text-center text-sm transition-colors hover:border-brand-blue peer-checked:border-brand-blue peer-checked:bg-secondary peer-checked:font-bold peer-checked:text-brand-deep peer-focus-visible:outline-3 peer-focus-visible:outline-brand-sky">
              {o.label}
              {o.sub && <span className="tnum text-xs font-normal text-muted-foreground">{o.sub}</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
