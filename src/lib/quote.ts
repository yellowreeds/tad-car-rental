import type { Car } from "./schema";

// PLACEHOLDER pricing model for the prototype. TAD supplies the real rules later; replace the tables below.
// Shapes follow the two reference sites: terms and mileage steps from Amazoncar, deposit/prepayment/age from both,
// and "+1,000,000 deposit lowers the fee by about 5,130" is Amazoncar's own stated rule.
export const termOptions = [12, 24, 36, 48, 60] as const;
export const kmOptions = [10000, 15000, 20000, 25000, 30000, 35000, 40000] as const;
export const KM_MIN = 10000;
export const KM_MAX = 50000;
export const pctOptions = [0, 10, 15, 20, 25, 30, 50] as const;
export const ageOptions = [21, 26, 30, 35] as const;
export const liabilityOptions = [1, 2, 3, 5] as const; // 억 won of property-damage cover
export const deductibleOptions = [30, 20] as const; // 만 won own-damage excess
export const maintenanceOptions = ["none", "basic", "premium"] as const;
export const regionOptions = ["seoul", "incheonGyeonggi", "gangwon", "daejeon", "gwangju", "daegu", "busan"] as const;
export const productOptions = ["rent", "lease"] as const;

export type Product = (typeof productOptions)[number];
export type RegionId = (typeof regionOptions)[number];
export type QuoteInput = {
  product: Product;
  termMonths: (typeof termOptions)[number];
  yearlyKm: number;
  depositPct: number;
  prepayPct: number;
  driverAge: (typeof ageOptions)[number];
  liabilityEok: (typeof liabilityOptions)[number];
  deductibleMan: (typeof deductibleOptions)[number];
  maintenance: (typeof maintenanceOptions)[number];
  region: RegionId;
};

const TERM_FACTOR = { 12: 1.191, 24: 1.076, 36: 1, 48: 0.939, 60: 0.886 } as const;
const AGE_FACTOR = { 21: 1.06, 26: 1, 30: 0.98, 35: 0.96 } as const;
const LIABILITY_ADD = { 1: 0, 2: 6000, 3: 11000, 5: 20000 } as const;
const DEDUCTIBLE_ADD = { 30: 0, 20: 5000 } as const;
const MAINTENANCE_ADD = { none: 0, basic: 25000, premium: 45000 } as const;
const LEASE_FACTOR = 1.107;
const DEPOSIT_RELIEF_PER_KRW = 5130 / 1_000_000;
const OTHER_REGION_FEE = 10000;
const REGION_OF: Record<string, RegionId> = {
  Seoul: "seoul", Incheon: "incheonGyeonggi", Suwon: "incheonGyeonggi", Daejeon: "daejeon", Gwangju: "gwangju", Daegu: "daegu", Busan: "busan",
};

export const regionOf = (car: Car): RegionId => REGION_OF[car.location.region.en] ?? "seoul";

// Anything that can be quoted: a fleet car, or one trim of a new-car model. `monthlyFeeKrw` is the fee under the default conditions.
export type Quotable = { priceNewKrw: number; monthlyFeeKrw: number; year: number; region: RegionId };
export const quotableCar = (car: Car): Quotable => ({ priceNewKrw: car.priceNewKrw, monthlyFeeKrw: car.monthlyFeeKrw, year: car.year, region: regionOf(car) });

// What the listed monthly fee stands for.
export const defaultInput = (car: Quotable): QuoteInput => ({
  product: "rent", termMonths: 36, yearlyKm: KM_MIN, depositPct: 0, prepayPct: 0,
  driverAge: 26, liabilityEok: 1, deductibleMan: 30, maintenance: "none", region: car.region,
});

// Untrusted number from the "enter your own" box: whole thousands inside the allowed range.
export const clampKm = (v: number) => (Number.isFinite(v) ? Math.min(KM_MAX, Math.max(KM_MIN, Math.round(v / 1000) * 1000)) : KM_MIN);

const round = (v: number, step: number) => Math.round(v / step) * step;

export function quote(car: Quotable, i: QuoteInput) {
  const depositKrw = round((car.priceNewKrw * i.depositPct) / 100, 1000);
  const prepaymentKrw = round((car.priceNewKrw * i.prepayPct) / 100, 1000);
  let m = car.monthlyFeeKrw * TERM_FACTOR[i.termMonths] * (i.product === "lease" ? LEASE_FACTOR : 1);
  m *= 1 + 0.04 * ((clampKm(i.yearlyKm) - KM_MIN) / 5000);
  m *= AGE_FACTOR[i.driverAge];
  m += LIABILITY_ADD[i.liabilityEok] + DEDUCTIBLE_ADD[i.deductibleMan] + MAINTENANCE_ADD[i.maintenance];
  if (i.region !== car.region) m += OTHER_REGION_FEE;
  m -= depositKrw * DEPOSIT_RELIEF_PER_KRW + prepaymentKrw / i.termMonths;
  const carAge = Math.max(0, 2026 - car.year);
  const residual = Math.max(0.2, 0.7 - 0.045 * (i.termMonths / 12) - 0.025 * carAge);
  return {
    monthlyKrw: Math.max(0, round(m, 10)),
    depositKrw,
    prepaymentKrw,
    buyoutKrw: round(car.priceNewKrw * residual, 1000),
  };
}
