"use client";

import { useState } from "react";
import { Heart, Share2 } from "lucide-react";
import { SAVED, useList, writeList } from "@/lib/local-list";

const btn = "inline-flex h-10 items-center gap-2 rounded-md border border-input px-3 text-sm font-semibold transition-colors hover:border-brand-blue hover:text-primary";

export function ShareSaveButtons({ id, title, labels }: { id: string; title: string; labels: { share: string; copied: string; save: string; saved: string } }) {
  const saved = useList(SAVED).includes(id);
  const [note, setNote] = useState("");
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setNote(labels.copied);
        setTimeout(() => setNote(""), 2500);
      }
    } catch {
      /* the person closed the share sheet */
    }
  };
  const toggle = () => {
    const list = JSON.parse(localStorage.getItem(SAVED) ?? "[]") as string[];
    writeList(SAVED, saved ? list.filter((x) => x !== id) : [id, ...list.filter((x) => x !== id)].slice(0, 30));
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={share} className={btn}><Share2 className="size-4" aria-hidden />{labels.share}</button>
      <button type="button" onClick={toggle} aria-pressed={saved} className={`${btn} ${saved ? "border-brand-magenta text-brand-magenta" : ""}`}>
        <Heart className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden />{saved ? labels.saved : labels.save}
      </button>
      <span role="status" className="text-sm text-muted-foreground">{note}</span>
    </div>
  );
}
