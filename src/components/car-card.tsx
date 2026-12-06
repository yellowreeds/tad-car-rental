import { Car as CarIcon, MapPin } from "lucide-react";
import { fill, type Dictionary, type Locale } from "@/i18n/dictionaries";
import type { Car } from "@/lib/schema";

const statusStyle = {
  available: "bg-emerald-100 text-emerald-900",
  rented: "bg-amber-100 text-amber-900",
  maintenance: "bg-slate-200 text-slate-800",
};

export function CarCard({ car, lang, dict }: { car: Car; lang: Locale; dict: Dictionary }) {
  const n = (v: number) => v.toLocaleString(lang);
  return (
    <li className="overflow-hidden rounded-xl border bg-card">
      {/* No photos in the dummy data yet: neutral placeholder keeps the layout honest. */}
      <div className="relative flex aspect-[16/10] items-center justify-center bg-muted">
        <CarIcon className="size-12 text-muted-foreground/50" aria-hidden />
        <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[car.status]}`}>
          {dict.status[car.status]}
        </span>
      </div>
      <div className="space-y-1 p-4">
        <p className="text-sm text-muted-foreground">{car.brand[lang]}</p>
        <h2 className="font-semibold leading-snug">{car.model[lang]}</h2>
        <p className="text-sm text-muted-foreground">{car.trim[lang]}</p>
        <p className="text-sm text-muted-foreground">
          {car.year} · {fill(dict.card.km, { km: n(car.mileageKm) })} · {dict.fuel[car.fuel]}
        </p>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5" aria-hidden />
          {car.location.region[lang]}
        </p>
        <p className="pt-2 text-lg font-bold text-primary">
          {fill(dict.card.perMonth, { price: n(car.monthlyFeeKrw) })}
        </p>
      </div>
    </li>
  );
}
