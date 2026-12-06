// The only file that knows where car data lives. Swap the internals for a DB later.
import "server-only";
import cars from "../../data/cars.json";
import photos from "../../data/photos.json";
import { z } from "zod";
import { carSchema, photoSchema, type Car, type Filters } from "./schema";

const photoById = z.record(z.string(), photoSchema).parse(photos);
const all: Car[] = carSchema.array().parse(cars).map((c) => ({ ...c, photo: photoById[c.id] }));

const sorters: Record<NonNullable<Filters["sort"]>, (a: Car, b: Car) => number> = {
  "fee-asc": (a, b) => a.monthlyFeeKrw - b.monthlyFeeKrw,
  "fee-desc": (a, b) => b.monthlyFeeKrw - a.monthlyFeeKrw,
  "year-desc": (a, b) => b.year - a.year,
  "km-asc": (a, b) => a.mileageKm - b.mileageKm,
};

export async function getCars(f: Filters = {}): Promise<Car[]> {
  const q = f.q?.toLowerCase();
  const hit = (c: Car) =>
    !q || [c.brand, c.model].some((l) => `${l.ko} ${l.en}`.toLowerCase().includes(q));
  return all
    .filter(
      (c) =>
        hit(c) &&
        (!f.brand || c.brand.en === f.brand) &&
        (!f.status || c.status === f.status) &&
        (!f.fuel || c.fuel === f.fuel) &&
        (!f.bodyType || c.bodyType === f.bodyType) &&
        (!f.maxFee || c.monthlyFeeKrw <= f.maxFee),
    )
    .sort(f.sort ? sorters[f.sort] : () => 0);
}

export async function getCar(id: string): Promise<Car | undefined> {
  return all.find((c) => c.id === id);
}

// Brands with how many cars each has (for the filter list).
export async function getBrands() {
  const m = new Map<string, { id: string; ko: string; en: string; count: number }>();
  for (const c of all) {
    const b = m.get(c.brand.en) ?? { id: c.brand.en, ko: c.brand.ko, en: c.brand.en, count: 0 };
    b.count++;
    m.set(c.brand.en, b);
  }
  return [...m.values()].sort((a, b) => b.count - a.count || a.en.localeCompare(b.en));
}
