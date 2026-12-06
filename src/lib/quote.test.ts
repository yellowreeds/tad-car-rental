import assert from "node:assert/strict";
import { test } from "node:test";
import { clampKm, defaultInput, quote } from "./quote.ts";
import type { Car } from "./schema.ts";

const car = { monthlyFeeKrw: 500000, priceNewKrw: 40_000_000, year: 2024, location: { region: { en: "Seoul" } } } as unknown as Car;

test("default conditions give the listed monthly fee", () => {
  assert.equal(quote(car, defaultInput(car)).monthlyKrw, 500000);
});

test("longer terms cost less per month, shorter cost more", () => {
  const d = defaultInput(car);
  const fee = (termMonths: 12 | 24 | 36 | 48 | 60) => quote(car, { ...d, termMonths }).monthlyKrw;
  assert.ok(fee(60) < fee(48) && fee(48) < fee(36) && fee(36) < fee(24) && fee(24) < fee(12));
});

test("deposit and prepayment lower the fee; lease and more mileage raise it", () => {
  const d = defaultInput(car);
  const base = quote(car, d).monthlyKrw;
  assert.ok(quote(car, { ...d, depositPct: 10 }).monthlyKrw < base);
  assert.ok(quote(car, { ...d, prepayPct: 10 }).monthlyKrw < base);
  assert.ok(quote(car, { ...d, product: "lease" }).monthlyKrw > base);
  assert.ok(quote(car, { ...d, yearlyKm: 30000 }).monthlyKrw > base);
  // 4,000,000 deposit x 5,130 per 1,000,000 = 20,520 off
  assert.equal(base - quote(car, { ...d, depositPct: 10 }).monthlyKrw, 20520);
});

test("your own mileage is clamped to 10,000 to 50,000 in whole thousands", () => {
  assert.equal(clampKm(500), 10000);
  assert.equal(clampKm(99999), 50000);
  assert.equal(clampKm(12345), 12000);
  assert.equal(clampKm(Number.NaN), 10000);
});
