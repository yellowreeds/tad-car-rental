import assert from "node:assert/strict";
import { test } from "node:test";
import cars from "../../data/cars.json" with { type: "json" };
import commercial from "../../data/commercial.json" with { type: "json" };
import models from "../../data/models.json" with { type: "json" };
import { lowestFee, matches, select } from "./listing.ts";
import { pickerBrands, pickerFuels, pickerKinds, pickerRows, pickRows } from "./picker.ts";
import { brandOrigin } from "./schema.ts";

const row = { brand: { ko: "현대", en: "Hyundai" }, model: { ko: "아반떼", en: "Avante" }, year: 2025, fuel: "gasoline", fee: 358000 };

test("origin comes from the brand", () => {
  assert.equal(matches({ origin: "domestic" }, row), true);
  assert.equal(matches({ origin: "imported" }, row), false);
});

test("a filter the category has no field for is ignored", () => {
  assert.equal(matches({ status: "available", bodyType: "suv" }, row), true);
});

test("max fee drops sale-only vehicles", () => {
  assert.equal(matches({ maxFee: 400000 }, { ...row, fee: undefined }), false);
  assert.equal(matches({ maxFee: 400000 }, row), true);
});

test("commercial vehicles sort by price", () => {
  const rows = commercial.map((c) => ({ ...c, price: c.salePriceKrw }));
  const asc = select(rows, { sort: "price-asc" }, (c) => c).map((c) => c.price);
  assert.deepEqual(asc, [...asc].sort((a, b) => a - b));
  const desc = select(rows, { sort: "price-desc" }, (c) => c).map((c) => c.price);
  assert.deepEqual(desc, [...desc].sort((a, b) => b - a));
});

test("a new-car model is priced from its cheapest trim", () => {
  assert.equal(lowestFee(models[0] as never), 358000);
});

test("every brand in the data is reachable from a picker tile", () => {
  const ids = (k: keyof typeof pickerBrands) => pickerBrands[k].map((t) => t.id);
  for (const r of [...cars, ...models]) assert.ok(ids(brandOrigin[r.brand.en]).includes(r.brand.en), r.brand.en);
  for (const r of commercial) assert.ok(ids("commercial").includes(r.brand.en), r.brand.en);
});

test("every picker tile has an origin", () => {
  for (const t of [...pickerBrands.domestic, ...pickerBrands.imported, ...pickerBrands.commercial]) assert.ok(brandOrigin[t.id], t.id);
});

test("every picker brand has at least two listings in every category it appears in", () => {
  const n = (rows: { brand: { en: string } }[], id: string) => rows.filter((r) => r.brand.en === id).length;
  for (const t of [...pickerBrands.domestic, ...pickerBrands.imported]) {
    assert.ok(n(cars, t.id) >= 2, `used ${t.id}`);
    assert.ok(n(models, t.id) >= 2, `new ${t.id}`);
  }
  for (const t of pickerBrands.commercial) assert.ok(n(commercial, t.id) >= 2, `commercial ${t.id}`);
});

test("the picker finds listings by category, origin, fuel, brand and type", () => {
  const rows = pickerRows(cars as never, models as never, commercial as never);
  assert.equal(rows.length, cars.length + models.length + commercial.length);
  assert.ok(pickRows(rows, { category: "new", origin: "imported", brand: "Tesla" }).length >= 2);
  assert.ok(pickRows(rows, { category: "used", origin: "domestic", fuel: "hybrid" }).every((r) => r.fuel === "hybrid" && r.origin === "domestic"));
  assert.ok(pickRows(rows, { category: "commercial", origin: "imported", kind: "bus" }).every((r) => r.kind === "bus")); // origin ignored
});

test("every picker fuel and commercial type has at least one listing", () => {
  const rows = pickerRows(cars as never, models as never, commercial as never);
  for (const f of pickerFuels.car) for (const c of ["new", "used"] as const) assert.ok(pickRows(rows, { category: c, origin: "domestic", fuel: f }).length + pickRows(rows, { category: c, origin: "imported", fuel: f }).length > 0, `${c} ${f}`);
  for (const f of pickerFuels.commercial) assert.ok(pickRows(rows, { category: "commercial", origin: "domestic", fuel: f }).length > 0, `commercial ${f}`);
  for (const k of pickerKinds) assert.ok(pickRows(rows, { category: "commercial", origin: "domestic", kind: k }).length > 0, k);
});
