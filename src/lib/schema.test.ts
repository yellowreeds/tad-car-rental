import assert from "node:assert/strict";
import { test } from "node:test";
import { filtersSchema } from "./schema.ts";

test("valid filters pass, fee band becomes a number", () => {
  assert.deepEqual(filtersSchema.parse({ q: " kia ", fuel: "hybrid", maxFee: "400000", sort: "fee-asc" }), {
    q: "kia", fuel: "hybrid", maxFee: 400000, sort: "fee-asc",
  });
});

test("untrusted values are dropped, never thrown", () => {
  const f = filtersSchema.parse({ status: "gone", brand: ["a"], fuel: "rocket", maxFee: "999", sort: "x", q: ["a", "b"], bodyType: ["suv"] });
  assert.deepEqual(Object.values(f).filter((v) => v !== undefined), []);
});

test("brand and status pass when valid", () => {
  assert.deepEqual(
    Object.fromEntries(Object.entries(filtersSchema.parse({ brand: "Kia", status: "available" })).filter(([, v]) => v !== undefined)),
    { brand: "Kia", status: "available" },
  );
});

import cars from "../../data/cars.json" with { type: "json" };
import commercial from "../../data/commercial.json" with { type: "json" };
import models from "../../data/models.json" with { type: "json" };
import { brandOrigin, carSchema, commercialSchema, modelSchema } from "./schema.ts";

test("all three data files parse and ids do not clash", () => {
  const ids = [...carSchema.array().parse(cars), ...modelSchema.array().parse(models), ...commercialSchema.array().parse(commercial)].map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("every brand in the data has an origin", () => {
  for (const r of [...cars, ...models, ...commercial]) assert.ok(brandOrigin[r.brand.en], r.brand.en);
});

test("a commercial vehicle has a price and no monthly fee (it is financed, not rented)", () => {
  const { salePriceKrw, ...bare } = commercial[0];
  assert.equal(commercialSchema.safeParse(bare).success, false);
  assert.equal(commercialSchema.safeParse({ ...bare, salePriceKrw: 1 }).success, true);
  assert.equal(commercialSchema.safeParse({ ...bare, salePriceKrw: 1, status: "rented" }).success, false);
  for (const v of commercial) assert.equal("monthlyFeeKrw" in v, false, v.id);
});
