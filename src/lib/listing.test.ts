import assert from "node:assert/strict";
import { test } from "node:test";
import cars from "../../data/cars.json" with { type: "json" };
import commercial from "../../data/commercial.json" with { type: "json" };
import models from "../../data/models.json" with { type: "json" };
import { lowestFee, matches, select } from "./listing.ts";
import { pickerBrands } from "./picker.ts";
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

test("sorting puts sale-only vehicles last when sorted by fee", () => {
  const rows = commercial.map((c) => ({ ...c, fee: (c as { monthlyFeeKrw?: number }).monthlyFeeKrw }));
  const out = select(rows, { sort: "fee-asc" }, (c) => c);
  assert.equal(out.at(-1)?.id, "t003");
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
