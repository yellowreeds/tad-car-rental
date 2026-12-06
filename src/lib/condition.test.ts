import assert from "node:assert/strict";
import { test } from "node:test";
import { conditionSummary } from "./condition.ts";
import type { Car } from "./schema.ts";

const car = (inspection: Pick<Car["inspection"], "exterior" | "frame">, history: Car["history"] = []) => ({ inspection, history }) as unknown as Car;

test("counts exterior and frame work together", () => {
  const s = conditionSummary(car({ exterior: { hood: "replaced", doorFL: "sheet-metal", doorRL: "sheet-metal" }, frame: { sheetMetal: 1, replaced: 0 } }));
  assert.deepEqual([s.sheetMetal, s.replaced, s.panelWork], [3, 1, 4]);
});

test("a clean car and its accident count", () => {
  const clean = conditionSummary(car({ exterior: {}, frame: { sheetMetal: 0, replaced: 0 } }));
  assert.equal(clean.panelWork, 0);
  const hit = conditionSummary(car({ exterior: {}, frame: { sheetMetal: 0, replaced: 0 } }, [{ type: "accident" }] as Car["history"]));
  assert.equal(hit.accidents, 1);
});
