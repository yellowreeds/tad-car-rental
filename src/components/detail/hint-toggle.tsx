"use client";

import { useId, useState } from "react";
import { CircleHelp } from "lucide-react";

// A "?" that opens one plain sentence under the title. Place it inside a flex-wrap row next to the heading.
export function HintToggle({ label, text }: { label: string; text: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" aria-expanded={open} aria-controls={id} aria-label={label} onClick={() => setOpen(!open)} className="-m-3 rounded-full p-3 text-muted-foreground hover:text-primary">
        <CircleHelp className="size-5" aria-hidden />
      </button>
      <p id={id} hidden={!open} className="animate-in fade-in slide-in-from-top-1 basis-full rounded-md bg-muted px-3 py-2 text-sm text-brand-ink/85 duration-200">{text}</p>
    </>
  );
}
