import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";

// Top banner in the Korean-marketplace manner: a message, a real car, and the card's magenta ribbon as a diagonal cut.
export function PromoBand({ lang, dict, car }: { lang: Locale; dict: Dictionary; car?: Car }) {
  const p = dict.promo;
  return (
    <div className="on-dark relative min-h-52 overflow-hidden rounded-lg bg-brand-blue text-white sm:min-h-60">
      <div className="relative z-10 flex h-full max-w-lg flex-col justify-center gap-4 p-7 sm:p-10">
        <p className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{p.title}</p>
        <p className="text-white/85">{p.body}</p>
        <Link href={`/${lang}#record`} className="btn w-fit">{p.cta}</Link>
      </div>
      {car?.photo && (
        <>
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[58%] bg-brand-magenta [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)] md:block" />
          <div className="absolute inset-y-0 right-0 hidden w-[58%] [clip-path:polygon(20%_0,100%_0,100%_100%,4%_100%)] md:block">
            <Image src={car.photo.file} alt="" fill priority sizes="45vw" className="object-cover object-[60%_55%]" />
          </div>
        </>
      )}
    </div>
  );
}
