"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";

// Shown inside the page frame when something throws. "Try again" re-renders the segment.
export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const l = hasLocale(lang) ? lang : "ko";
  const e = getDictionary(l).error;
  return (
    <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-20">
      <h1 className="t-h1 text-brand-ink">{e.title}</h1>
      <p className="mt-4 max-w-xl text-brand-ink/80">{e.body}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn !h-12 !px-7">{e.retry}</button>
        <Link href={`/${l}`} className="inline-flex h-12 items-center rounded-md border border-input px-7 font-semibold hover:border-brand-blue hover:text-primary">{e.home}</Link>
      </div>
    </main>
  );
}
