import Link from "next/link";
import { CarFront, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { CarArt } from "./car-art";

const icons = [ShieldCheck, CarFront, TriangleAlert, Wrench];

// One Apple-style opening: the words, then the car drives in, with the card's magenta ribbon under it.
export function Hero({ lang, dict, count }: { lang: Locale; dict: Dictionary; count: number }) {
  const h = dict.hero;
  return (
    <section className="relative isolate flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-clip bg-background text-center">
      <div className="mx-auto max-w-4xl px-4 pt-16 sm:pt-24">
        <h1 className="t-display rise text-brand-ink">{h.title}</h1>
        <p className="t-lead rise mx-auto mt-6 max-w-2xl text-brand-ink/75 [animation-delay:120ms]">{fill(h.subtitle, { count })}</p>
        <div className="rise mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 [animation-delay:240ms]">
          <a href="tel:15226373" className="btn">{dict.cta.consult}</a>
          <Link href={`/${lang}#cars`} className="link-arrow">{h.browse}</Link>
        </div>
      </div>

      <div className="relative mt-10">
        <div aria-hidden className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-2/3 max-w-3xl rounded-full bg-brand-sky/15 blur-3xl" />
        <div className="hero-car">
          <CarArt car={{ bodyType: "sedan", colorHex: "#2432a3" }} reflect className="drive-in mx-auto w-full max-w-4xl px-4" />
        </div>
        <ul className="mx-auto -mt-10 grid max-w-4xl grid-cols-2 justify-items-start gap-x-6 gap-y-3 bg-brand-magenta px-8 py-5 text-sm font-semibold text-white [clip-path:polygon(28px_0,100%_0,calc(100%-28px)_100%,0_100%)] sm:flex sm:flex-nowrap sm:items-center sm:justify-center sm:gap-x-8 sm:px-10 sm:py-4">
          {h.points.map((p, i) => {
            const Icon = icons[i];
            return (
              <li key={p} className="flex items-center gap-2">
                <Icon className="size-4" aria-hidden />
                {p}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
