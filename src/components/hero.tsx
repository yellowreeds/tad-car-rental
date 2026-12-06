import Link from "next/link";
import { CarFront, TriangleAlert, ShieldCheck, Wrench } from "lucide-react";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import { CarArt } from "./car-art";

const icons = [ShieldCheck, CarFront, TriangleAlert, Wrench];

// The company card as a layout: cream half, royal-blue half, magenta ribbon of icon discs between.
function Ribbon({ className }: { className: string }) {
  return (
    <div aria-hidden className={`bg-brand-magenta text-white ${className}`}>
      {icons.map((Icon, i) => (
        <span key={i} className="flex size-11 items-center justify-center rounded-full border-2 border-white/80">
          <Icon className="size-5" />
        </span>
      ))}
    </div>
  );
}

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const h = dict.hero;
  return (
    <section className="relative grid lg:grid-cols-2">
      <div className="bg-background px-4 pb-16 pt-12 lg:pb-28 lg:pt-20 lg:pl-[max(1rem,calc((100vw-80rem)/2+1rem))] lg:pr-24">
        <h1 className="rise max-w-xl text-balance text-4xl font-extrabold leading-[1.15] tracking-tight text-brand-ink sm:text-5xl">
          {h.title}
        </h1>
        <p className="rise mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground [animation-delay:80ms]">{h.subtitle}</p>
        <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:160ms]">
          <Link
            href={`/${lang}#cars`}
            className="flex h-12 items-center rounded-md bg-primary px-7 font-semibold text-primary-foreground transition-colors hover:bg-brand-deep"
          >
            {h.browse}
          </Link>
          <a
            href="tel:15226373"
            className="flex h-12 items-center rounded-md border-2 border-brand-magenta px-7 font-semibold text-brand-magenta transition-colors hover:bg-brand-magenta hover:text-white"
          >
            {h.consult}
          </a>
        </div>
      </div>

      <Ribbon className="ribbon-cut flex items-center justify-around gap-4 px-4 py-5 lg:hidden" />

      <div className="bg-brand-blue px-4 py-12 text-white lg:py-20 lg:pl-24 lg:pr-[max(1rem,calc((100vw-80rem)/2+1rem))]">
        <CarArt car={{ bodyType: "sedan", colorHex: "#f6f3ea" }} className="rise mx-auto w-full max-w-lg drop-shadow-2xl" />
        <p className="mt-6 text-sm font-semibold text-white/80">{h.panel}</p>
        <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {h.points.map((p) => (
            <li key={p} className="flex items-center gap-2 font-medium">
              <span aria-hidden className="size-2 rounded-sm bg-brand-magenta" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <Ribbon className="absolute left-1/2 top-14 bottom-14 hidden w-[84px] -translate-x-1/2 flex-col items-center justify-around [clip-path:polygon(0_0,100%_52px,100%_calc(100%-52px),0_100%)] lg:flex" />
    </section>
  );
}
