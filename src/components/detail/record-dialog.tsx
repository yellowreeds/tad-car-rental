"use client";

import { useRef, type ReactNode } from "react";
import { FileText } from "lucide-react";

// Opens the full inspection record in a dialog. The record itself is server-rendered and passed in as children.
export function RecordDialog({ labels, children }: { labels: { open: string; title: string; print: string; close: string }; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-muted font-semibold hover:bg-secondary">
        <FileText className="size-4" aria-hidden />{labels.open}<span aria-hidden>›</span>
      </button>
      <dialog
        ref={ref}
        aria-labelledby="record-title"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="printable m-auto max-h-[calc(100vh-2rem)] w-[min(56rem,calc(100vw-2rem))] overflow-auto rounded-lg border-0 bg-card p-0 text-brand-ink backdrop:bg-black/50"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="record-title" className="text-xl font-extrabold tracking-tight sm:text-2xl">{labels.title}</h2>
            <div className="no-print flex shrink-0 gap-2">
              <button type="button" onClick={() => window.print()} className="h-10 rounded-md border border-input px-3 text-sm font-semibold hover:border-brand-blue">{labels.print}</button>
              <button type="button" onClick={() => ref.current?.close()} className="h-10 rounded-md px-3 text-sm font-semibold text-muted-foreground hover:text-primary">{labels.close}</button>
            </div>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
