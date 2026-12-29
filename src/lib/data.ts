// The only file that knows where car data lives. Swap the internals for a DB later.
import "server-only";
import cars from "../../data/cars.json";
import commercial from "../../data/commercial.json";
import models from "../../data/models.json";
import photos from "../../data/photos.json";
import terms from "../../data/terms.json";
import { z } from "zod";
import { lowestFee, select, type Row } from "./listing";
import { brandOrigin, carSchema, commercialSchema, modelSchema, photoSchema, termsSchema, type Car, type Category, type CommercialVehicle, type Filters, type NewModel } from "./schema";

const photoById = z.record(z.string(), photoSchema).parse(photos);
const withPhoto = <T extends { id: string }>(rows: T[]) => rows.map((r) => ({ ...r, photo: photoById[r.id] }));
const all: Car[] = withPhoto(carSchema.array().parse(cars));
const allModels: NewModel[] = withPhoto(modelSchema.array().parse(models));
const allCommercial: CommercialVehicle[] = withPhoto(commercialSchema.array().parse(commercial));

const carRow = (c: Car): Row => ({ ...c, bodyType: c.bodyType, fee: c.monthlyFeeKrw, km: c.mileageKm });
const modelRow = (m: NewModel): Row => ({ ...m, fee: lowestFee(m) });
const commercialRow = (v: CommercialVehicle): Row => ({ ...v, kind: v.vehicleType, price: v.salePriceKrw, km: v.mileageKm });

export async function getCars(f: Filters = {}): Promise<Car[]> {
  return select(all, f, carRow);
}
export async function getModels(f: Filters = {}) {
  return select(allModels, f, modelRow);
}
export async function getCommercials(f: Filters = {}) {
  return select(allCommercial, f, commercialRow);
}

export async function getCar(id: string): Promise<Car | undefined> {
  return all.find((c) => c.id === id);
}

// Brands with how many listings each has in a category (for the filter list), limited to one origin when given.
export async function getBrands(category: Category = "used", origin?: Filters["origin"]) {
  const rows: { brand: { ko: string; en: string } }[] = { used: all, new: allModels, commercial: allCommercial }[category];
  const m = new Map<string, { id: string; ko: string; en: string; count: number }>();
  for (const { brand } of rows) {
    if (origin && brandOrigin[brand.en] !== origin) continue;
    const b = m.get(brand.en) ?? { id: brand.en, ko: brand.ko, en: brand.en, count: 0 };
    b.count++;
    m.set(brand.en, b);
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

export async function getModel(id: string) {
  return allModels.find((m) => m.id === id);
}
// Other models, closest first: same body type, same fuel, same brand.
export async function getSimilarModels(model: NewModel, limit = 4) {
  const score = (m: NewModel) => (m.bodyType === model.bodyType ? 2 : 0) + (m.fuel === model.fuel ? 1 : 0) + (m.brand.en === model.brand.en ? 1 : 0);
  return allModels.filter((m) => m.id !== model.id).sort((a, b) => score(b) - score(a)).slice(0, limit);
}
// Other commercial vehicles, closest first: same type, same brand.
export async function getSimilarCommercials(v: CommercialVehicle, limit = 4) {
  const score = (x: CommercialVehicle) => (x.vehicleType === v.vehicleType ? 2 : 0) + (x.brand.en === v.brand.en ? 1 : 0);
  return allCommercial.filter((x) => x.id !== v.id).sort((a, b) => score(b) - score(a)).slice(0, limit);
}
export async function getCommercial(id: string) {
  return allCommercial.find((v) => v.id === id);
}
