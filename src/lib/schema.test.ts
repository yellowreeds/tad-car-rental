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
