import type { Car } from "./schema";

// Condition facts derived once, so the list card and the detail page always agree.
export function conditionSummary(car: Car) {
  const exterior = Object.values(car.inspection.exterior);
  const sheetMetal = exterior.filter((v) => v === "sheet-metal").length + car.inspection.frame.sheetMetal;
  const replaced = exterior.filter((v) => v === "replaced").length + car.inspection.frame.replaced;
  return {
    accidents: car.history.filter((h) => h.type === "accident").length,
    sheetMetal,
    replaced,
    panelWork: sheetMetal + replaced,
  };
}
