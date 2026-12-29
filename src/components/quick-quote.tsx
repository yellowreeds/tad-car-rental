"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { MessageSquareText, Phone, X } from "lucide-react";
import { useActiveCategory } from "@/components/header-nav";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { categories, type Category } from "@/lib/schema";

const EVENT = "tad:quote";

// Any "ask us" button can open the quick-quote panel for one kind of enquiry.
export function ConsultButton({ kind, className, children }: { kind: Category; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: { kind } }))}>
      {children}
    </button>
  );
}

const field = "h-12 w-full rounded-lg border border-input bg-card px-3 text-base placeholder:text-muted-foreground hover:border-brand-blue focus:border-brand-blue";
const phoneOk = (v: string) => /^0\d{8,10}$/.test(v.replace(/[\s-]/g, ""));

// The "get a quick quote" widget, on every page. For now it is a view only: it checks the form but sends nothing,
// and says so (saving the request comes next).
export function QuickQuote({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const q = dict.quickQuote;
  const active = useActiveCategory(lang);
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<Category>();
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; consent?: boolean }>({});
  const [done, setDone] = useState(false);
  const kind = picked ?? active ?? "new";
  const panel = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    const on = (e: Event) => {
      setPicked((e as CustomEvent<{ kind: Category }>).detail.kind);
      setDone(false);
      setOpen(true);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus();
  }, [open]);

  const close = () => { setOpen(false); pill.current?.focus(); };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next = { name: !String(f.get("name") ?? "").trim(), phone: !phoneOk(String(f.get("phone") ?? "")), consent: !f.get("consent") };
    setErrors(next);
    if (!next.name && !next.phone && !next.consent) setDone(true);
  };
  const err = (on: boolean | undefined, key: keyof typeof q.errors) => on && <p id={`${id}-${key}`} role="alert" className="mt-1 text-sm font-semibold text-destructive">{q.errors[key]}</p>;

  return (
    <div className="no-print fixed bottom-24 right-4 z-40 flex flex-col items-end gap-3 lg:bottom-6 lg:right-6" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      {open && (
        <div ref={panel} id={`${id}-panel`} role="dialog" aria-modal="false" aria-labelledby={`${id}-title`} className="animate-in fade-in slide-in-from-bottom-2 max-h-[calc(100vh-9rem)] w-[min(23rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-[0_24px_48px_-16px_rgb(21_31_107/0.45)] duration-200">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id={`${id}-title`} className="t-h3 text-brand-ink">{q.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{q.lead}</p>
            </div>
            <button type="button" onClick={close} aria-label={q.close} className="-m-2 flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-muted"><X className="size-5" aria-hidden /></button>
          </div>

          {done ? (
            <div role="status" className="mt-5 space-y-4">
              <p className="rounded-lg bg-secondary p-4 text-sm leading-relaxed text-brand-deep">{q.draftNote}</p>
              <a href="tel:15226373" className="btn w-full"><Phone className="size-4" aria-hidden />{q.call} <span className="tnum">1522-6373</span></a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-5 space-y-4">
              <fieldset>
                <legend className="mb-2 text-sm font-bold text-brand-ink">{q.kind}</legend>
                <div className="grid gap-2">
                  {categories.map((c) => (
                    <label key={c} className="cursor-pointer">
                      <input type="radio" name="kind" value={c} checked={kind === c} onChange={() => setPicked(c)} className="peer sr-only" />
                      <span className={`flex h-11 items-center rounded-lg border px-3 text-sm font-semibold transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-brand-sky ${c === "commercial" ? "border-brand-magenta/40 peer-checked:border-brand-magenta peer-checked:bg-brand-magenta peer-checked:text-white" : "border-input hover:border-brand-blue peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white"}`}>{q.kinds[c]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor={`${id}-name`} className="mb-1 block text-sm font-bold text-brand-ink">{q.name}</label>
                <input id={`${id}-name`} name="name" autoComplete="name" aria-invalid={errors.name || undefined} aria-describedby={errors.name ? `${id}-name-err` : undefined} className={field} />
                {err(errors.name, "name")}
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className="mb-1 block text-sm font-bold text-brand-ink">{q.phone}</label>
                <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" aria-invalid={errors.phone || undefined} className={field} />
                {err(errors.phone, "phone")}
              </div>
              <div>
                <label htmlFor={`${id}-car`} className="mb-1 block text-sm font-bold text-brand-ink">{q.car}</label>
                <input id={`${id}-car`} name="car" placeholder={q.carHint} className={field} />
              </div>
              <div>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" name="consent" className="size-5 accent-brand-blue" aria-invalid={errors.consent || undefined} />
                  {q.consent}
                </label>
                {err(errors.consent, "consent")}
              </div>
              <button type="submit" className="btn w-full">{q.submit}</button>
              <a href="tel:15226373" className="flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline"><Phone className="size-4" aria-hidden />{q.call} <span className="tnum">1522-6373</span></a>
            </form>
          )}
        </div>
      )}
      <button
        ref={pill}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => (open ? close() : setOpen(true))}
        className="btn !h-12 gap-2 !px-5 shadow-[0_12px_28px_-10px_rgb(179_32_107/0.7)]"
      >
        <MessageSquareText className="size-5" aria-hidden />
        {q.open}
      </button>
    </div>
  );
}
