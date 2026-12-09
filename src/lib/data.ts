// The only file that knows where car data lives. Swap the internals for a DB later.
import "server-only";
import cars from "../../data/cars.json";
import commercial from "../../data/commercial.json";
import models from "../../data/models.json";
import photos from "../../data/photos.json";
import terms from "../../data/terms.json";
import { z } from "zod";
import { carSchema, commercialSchema, modelSchema, photoSchema, termsSchema, type Car, type CommercialVehicle, type Filters, type NewModel } from "./schema";

const photoById = z.record(z.string(), photoSchema).parse(photos);
const withPhoto = <T extends { id: string }>(rows: T[]) => rows.map((r) => ({ ...r, photo: photoById[r.id] }));
const all: Car[] = withPhoto(carSchema.array().parse(cars));
const allModels: NewModel[] = withPhoto(modelSchema.array().parse(models));
const allCommercial: CommercialVehicle[] = withPhoto(commercialSchema.array().parse(commercial));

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

export async function getTerms() {
  return termsSchema.parse(terms);
}

// Same model first, then the closest by body type, fuel and monthly fee. The car itself is never listed.
export async function getSimilarCars(car: Car, limit = 4): Promise<Car[]> {
  const score = (c: Car) =>
    (c.brand.en === car.brand.en ? 2 : 0) + (c.model.en === car.model.en ? 4 : 0) + (c.bodyType === car.bodyType ? 2 : 0) +
    (c.fuel === car.fuel ? 1 : 0) - Math.abs(c.monthlyFeeKrw - car.monthlyFeeKrw) / 200000 + (c.status === "available" ? 0.5 : 0);
  return all.filter((c) => c.id !== car.id).sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export async function getModels() {
  return allModels;
}
export async function getModel(id: string) {
  return allModels.find((m) => m.id === id);
}
export async function getCommercials() {
  return allCommercial;
}
export async function getCommercial(id: string) {
  return allCommercial.find((v) => v.id === id);
}
