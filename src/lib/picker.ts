import { lowestFee } from "./listing.ts";
import { brandOrigin, type Car, type Category, type CommercialVehicle, type NewModel } from "./schema.ts";

// The brand tiles of the front-page picker, in the order the CEO drew them. `id` is the English brand name used in the data.
export type Tile = { id: string; ko: string; en: string };

export const pickerBrands: Record<"domestic" | "imported" | "commercial", Tile[]> = {
  domestic: [
    { id: "Hyundai", ko: "현대", en: "Hyundai" },
    { id: "Kia", ko: "기아", en: "Kia" },
    { id: "Genesis", ko: "제네시스", en: "Genesis" },
    { id: "KG Mobility", ko: "KG모빌리티", en: "KG Mobility" },
    { id: "Renault", ko: "르노", en: "Renault" },
    { id: "Chevrolet", ko: "쉐보레", en: "Chevrolet" },
  ],
  imported: [
    { id: "Mercedes-Benz", ko: "벤츠", en: "Mercedes-Benz" },
    { id: "BMW", ko: "BMW", en: "BMW" },
    { id: "Lexus", ko: "렉서스", en: "Lexus" },
    { id: "Audi", ko: "아우디", en: "Audi" },
    { id: "Volvo", ko: "볼보", en: "Volvo" },
    { id: "Tesla", ko: "테슬라", en: "Tesla" },
  ],
  commercial: [
    { id: "Hyundai", ko: "현대", en: "Hyundai" },
    { id: "Tata Daewoo", ko: "타타대우", en: "Tata Daewoo" },
    { id: "Mercedes-Benz", ko: "벤츠", en: "Mercedes-Benz" },
    { id: "Volvo", ko: "볼보", en: "Volvo" },
  ],
};

// Fuel choices the picker offers: the CEO's four for cars, and the two a commercial fleet really has.
export const pickerFuels = { car: ["gasoline", "diesel", "electric", "hybrid"], commercial: ["diesel", "electric"] } as const;
export const pickerKinds = ["truck", "tractor", "bus", "special"] as const;

// What the picker needs to know about every listing, nothing more (it is sent to the browser).
export type PickerRow = {
  id: string;
  category: Category;
  brand: { ko: string; en: string };
  origin: "domestic" | "imported";
  model: { ko: string; en: string };
  year: number;
  fuel: string;
  kind?: string;
  fee?: number;
  salePrice?: number;
  photo?: string;
};

export function pickerRows(cars: Car[], models: NewModel[], commercial: CommercialVehicle[]): PickerRow[] {
  const base = (x: { id: string; brand: PickerRow["brand"]; model: PickerRow["model"]; year: number; fuel: string; photo?: { file: string } }, category: Category) =>
    ({ id: x.id, category, brand: x.brand, origin: brandOrigin[x.brand.en], model: x.model, year: x.year, fuel: x.fuel, photo: x.photo?.file });
  return [
    ...cars.map((c) => ({ ...base(c, "used"), fee: c.monthlyFeeKrw })),
    ...models.map((m) => ({ ...base(m, "new"), fee: lowestFee(m) })),
    ...commercial.map((v) => ({ ...base(v, "commercial"), kind: v.vehicleType, fee: v.monthlyFeeKrw, salePrice: v.salePriceKrw })),
  ];
}

export type Pick = { category: Category; origin: "domestic" | "imported"; fuel?: string; brand?: string; kind?: string };

// Origin only narrows cars; a commercial vehicle is chosen by maker, fuel and type.
export const pickRows = (rows: PickerRow[], p: Pick) =>
  rows.filter(
    (r) =>
      r.category === p.category &&
      (p.category === "commercial" || r.origin === p.origin) &&
      (!p.fuel || r.fuel === p.fuel) &&
      (!p.brand || r.brand.en === p.brand) &&
      (!p.kind || r.kind === p.kind),
  );
