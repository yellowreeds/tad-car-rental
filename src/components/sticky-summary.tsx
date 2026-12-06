"use client";

import { useEffect, useState } from "react";

// A slim bar under the header once the price block has scrolled out of view: name, fee, and the call button.
export function StickySummary({ name, price, cta, watch }: { name: string; price: string; cta: string; watch: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById(watch);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [watch]);
  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 top-16 z-30 border-b border-border bg-card transition-transform duration-300 ease-out motion-reduce:transition-none ${show ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4">
        <p className="truncate font-bold text-brand-ink">{name}</p>
        <div className="flex shrink-0 items-center gap-4">
          <p className="tnum text-lg font-extrabold text-primary">{price}</p>
          <a href="tel:15226373" className="btn !h-10 max-sm:hidden">{cta}</a>
        </div>
      </div>
    </div>
  );
}
