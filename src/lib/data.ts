// The only file that knows where car data lives. Swap the internals for a DB later.
import "server-only";
import cars from "../../data/cars.json";
import { carSchema, type Car, type Filters } from "./schema";

const all: Car[] = carSchema.array().parse(cars);

const sorters: Record<NonNullable<Filters["sort"]>, (a: Car, b: Car) => number> = {
  "fee-asc": (a, b) => a.monthlyFeeKrw - b.monthlyFeeKrw,
  "fee-desc": (a, b) => b.monthlyFeeKrw - a.monthlyFeeKrw,
  "year-desc": (a, b) => b.year - a.year,
  "km-asc": (a, b) => a.mileageKm - b.mileageKm,
};

export async function getCars(f: Filters = {}): Promise<Car[]> {
  const q = f.q?.toLowerCase();
  const hit = (c: Car) =>
    !q ||
    [c.brand, c.model].some((l) => `${l.ko} ${l.en}`.toLowerCase().includes(q));
  return all
    .filter(
      (c) =>
        hit(c) &&
        (!f.fuel || c.fuel === f.fuel) &&
        (!f.bodyType || c.bodyType === f.bodyType) &&
        (!f.maxFee || c.monthlyFeeKrw <= f.maxFee),
    )
    .sort(f.sort ? sorters[f.sort] : () => 0);
}

export async function getCar(id: string): Promise<Car | undefined> {
  return all.find((c) => c.id === id);
}
