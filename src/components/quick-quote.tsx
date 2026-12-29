"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, ChevronDown, MessageSquareText, Phone, X } from "lucide-react";
import { useActiveCategory } from "@/components/header-nav";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { formatPhone, isMobile } from "@/lib/phone";
import { categories, type Category } from "@/lib/schema";

const EVENT = "tad:quote";
const WIDE = "(min-width: 1280px)"; // from here the form floats open on the right; below it, a button opens it

// Any "ask us" button can send the visitor to the quick-quote form with one kind of enquiry chosen.
export function ConsultButton({ kind, className, children }: { kind: Category; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: { kind } }))}>
      {children}
    </button>
  );
}

const field = "h-12 w-full rounded-lg border border-input bg-card px-3 text-base placeholder:text-muted-foreground hover:border-brand-blue focus:border-brand-blue";
// The form itself. For now it is a view only: it checks the fields but sends nothing, and says so (saving comes next).
function QuoteForm({ dict, kind, onKind, onDone, autoFocus }: { dict: Dictionary; kind: Category; onKind: (c: Category) => void; onDone: () => void; autoFocus?: boolean }) {
  const q = dict.quickQuote;
  const id = useId();
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; consent?: boolean }>({});
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState<string>();
  const name = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (autoFocus) name.current?.focus(); }, [autoFocus]);
  useEffect(() => { if (sent !== undefined && !popup.current?.open) popup.current?.showModal(); }, [sent]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const who = String(f.get("name") ?? "").trim();
    const next = { name: !who, phone: !isMobile(phone), consent: !f.get("consent") };
    setErrors(next);
    if (!next.name && !next.phone && !next.consent) setSent(who);
  };
  const err = (on: boolean | undefined, key: keyof typeof q.errors) => on && <p id={`${id}-${key}-err`} role="alert" className="mt-1 text-sm font-semibold text-destructive">{q.errors[key]}</p>;

  return (
    <>
      <form onSubmit={submit} noValidate className="space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm font-bold text-brand-ink">{q.kind}</legend>
          <div className="grid gap-2">
            {categories.map((c) => (
              <label key={c} className="cursor-pointer">
                <input type="radio" name="kind" value={c} checked={kind === c} onChange={() => onKind(c)} className="peer sr-only" />
                <span className={`flex h-11 items-center rounded-lg border px-3 text-sm font-semibold transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-brand-sky ${c === "commercial" ? "border-brand-magenta/40 peer-checked:border-brand-magenta peer-checked:bg-brand-magenta peer-checked:text-white" : "border-input hover:border-brand-blue peer-checked:border-brand-blue peer-checked:bg-brand-blue peer-checked:text-white"}`}>{q.kinds[c]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${id}-name`} className="mb-1 block text-sm font-bold text-brand-ink">{q.name}</label>
          <input ref={name} id={`${id}-name`} name="name" autoComplete="name" aria-invalid={errors.name || undefined} aria-describedby={errors.name ? `${id}-name-err` : undefined} className={field} />
          {err(errors.name, "name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="mb-1 block text-sm font-bold text-brand-ink">{q.phone}</label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={13}
            placeholder="010-0000-0000"
            value={phone}
            onChange={(e) => setPhone((p) => formatPhone(e.target.value, p))}
            aria-invalid={errors.phone || undefined}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
            className={`${field} tnum`}
          />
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

      <dialog
        ref={popup}
        aria-labelledby={`${id}-sent`}
        onClose={() => { setSent(undefined); onDone(); }}
        className="animate-in fade-in zoom-in-95 m-auto w-[min(24rem,calc(100vw-2rem))] rounded-xl border-0 bg-card p-8 text-center text-brand-ink shadow-2xl duration-200 backdrop:bg-black/50"
      >
        <CheckCircle2 className="mx-auto size-14 text-brand-blue" aria-hidden />
        <h2 id={`${id}-sent`} className="t-h3 mt-4">{q.sentTitle}</h2>
        <p className="mt-3 text-base leading-relaxed text-brand-ink/85">{fill(q.sentBody, { name: sent ?? "" })}<br />{q.sentWait}</p>
        <form method="dialog" className="mt-6"><button className="btn w-full" autoFocus>{q.sentOk}</button></form>
      </dialog>
    </>
  );
}

// Which kind of enquiry the form starts on: the page you are on, unless a button chose one.
function useKind(lang: Locale, onRequest: () => void) {
  const active = useActiveCategory(lang);
  const [picked, setPicked] = useState<Category>();
  const [n, setN] = useState(0); // bumping it gives the form a fresh start
  useEffect(() => {
    const on = (e: Event) => {
      setPicked((e as CustomEvent<{ kind: Category }>).detail.kind);
      setN((x) => x + 1);
      onRequest();
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [onRequest]);
  return { kind: picked ?? active ?? "new", setPicked, n, reset: () => setN((x) => x + 1) };
}

// Wide screens: the form floats on the right, fixed in place and open from the start. Its header folds it away if it is in the way.
export function QuickQuoteFloat({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const q = dict.quickQuote;
  const [open, setOpen] = useState(true);
  const [focus, setFocus] = useState(0);
  const id = useId();
  const { kind, setPicked, n, reset } = useKind(lang, () => {
    if (!matchMedia(WIDE).matches) return;
    setOpen(true);
    setFocus((x) => x + 1);
  });
  return (
    <aside aria-label={q.title} className="no-print fixed right-6 top-24 z-40 hidden w-72 xl:block">
      <div className="max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-xl border border-border bg-card shadow-[0_24px_48px_-16px_rgb(21_31_107/0.4)]">
        <button type="button" aria-expanded={open} aria-controls={`${id}-body`} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
          <span>
            <span className="t-h3 block text-brand-ink">{q.title}</span>
            {open && <span className="mt-1 block text-sm font-normal text-muted-foreground">{q.lead}</span>}
          </span>
          <ChevronDown className={`size-5 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "" : "-rotate-90"}`} aria-hidden />
        </button>
        {open && (
          <div id={`${id}-body`} className="animate-in fade-in px-5 pb-5 duration-200">
            <QuoteForm key={n} dict={dict} kind={kind} onKind={setPicked} onDone={reset} autoFocus={focus > 0} />
          </div>
        )}
      </div>
    </aside>
  );
}

// Narrow screens: a button at the bottom right opens the same form in a panel.
export function QuickQuoteMobile({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const q = dict.quickQuote;
  const [open, setOpen] = useState(false);
  const pill = useRef<HTMLButtonElement>(null);
  const id = useId();
  const { kind, setPicked, n, reset } = useKind(lang, () => { if (!matchMedia(WIDE).matches) setOpen(true); });
  const close = () => { setOpen(false); pill.current?.focus(); };
  return (
    <div className="no-print fixed bottom-24 right-4 z-40 flex flex-col items-end gap-3 xl:hidden" onKeyDown={(e) => e.key === "Escape" && open && close()}>
      {open && (
        <div id={`${id}-panel`} role="dialog" aria-modal="false" aria-labelledby={`${id}-title`} className="animate-in fade-in slide-in-from-bottom-2 max-h-[calc(100vh-9rem)] w-[min(23rem,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-border bg-card p-5 shadow-[0_24px_48px_-16px_rgb(21_31_107/0.45)] duration-200">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <h2 id={`${id}-title`} className="t-h3 text-brand-ink">{q.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{q.lead}</p>
            </div>
            <button type="button" onClick={close} aria-label={q.close} className="-m-2 flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-muted"><X className="size-5" aria-hidden /></button>
          </div>
          <QuoteForm key={n} dict={dict} kind={kind} onKind={setPicked} onDone={() => { reset(); setOpen(false); }} autoFocus />
        </div>
      )}
      <button ref={pill} type="button" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => (open ? close() : setOpen(true))} className="btn !h-12 gap-2 !px-5 shadow-[0_12px_28px_-10px_rgb(179_32_107/0.7)]">
        <MessageSquareText className="size-5" aria-hidden />
        {q.open}
      </button>
    </div>
  );
}
