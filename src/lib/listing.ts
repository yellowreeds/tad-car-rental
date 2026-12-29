// Pure filtering and sorting shared by the three categories (kept apart from data.ts so it can be tested).
import { brandOrigin, type Filters, type NewModel } from "./schema.ts";

export type Row = {
  brand: { ko: string; en: string };
  model: { ko: string; en: string };
  year: number;
  fuel?: string;
  bodyType?: string;
  kind?: string; // commercial vehicle type
  status?: string;
  fee?: number; // monthly fee; commercial vehicles are financed, so they have none
  price?: number; // purchase price (commercial vehicles)
  km?: number;
};

export const lowestFee = (m: NewModel) => Math.min(...m.trims.map((t) => t.monthlyFeeKrw));

// A filter a category has no field for (a new car has no status, a truck has no body type) is ignored, not failed.
export function matches(f: Filters, r: Row) {
  const q = f.q?.toLowerCase();
  return (
    (!q || [r.brand, r.model].some((l) => `${l.ko} ${l.en}`.toLowerCase().includes(q))) &&
    (!f.brand || r.brand.en === f.brand) &&
    (!f.origin || brandOrigin[r.brand.en] === f.origin) &&
    (!f.status || r.status === undefined || r.status === f.status) &&
    (!f.fuel || r.fuel === undefined || r.fuel === f.fuel) &&
    (!f.bodyType || r.bodyType === undefined || r.bodyType === f.bodyType) &&
    (!f.vehicleType || r.kind === undefined || r.kind === f.vehicleType) &&
    (!f.maxFee || (r.fee !== undefined && r.fee <= f.maxFee))
  );
}

const byFee = (a: Row, b: Row) => (a.fee ?? Infinity) - (b.fee ?? Infinity);
const sorters: Record<NonNullable<Filters["sort"]>, (a: Row, b: Row) => number> = {
  "fee-asc": byFee,
  "fee-desc": (a, b) => (b.fee ?? -1) - (a.fee ?? -1),
  "price-asc": (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
  "price-desc": (a, b) => (b.price ?? -1) - (a.price ?? -1),
  "year-desc": (a, b) => b.year - a.year,
  "km-asc": (a, b) => (a.km ?? Infinity) - (b.km ?? Infinity),
};

export function select<T>(items: T[], f: Filters, row: (t: T) => Row): T[] {
  const sort = f.sort ? sorters[f.sort] : undefined;
  return items.filter((t) => matches(f, row(t))).sort(sort && ((a, b) => sort(row(a), row(b))));
}
