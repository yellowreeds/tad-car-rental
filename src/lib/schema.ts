import { z } from "zod";

const localized = z.object({ ko: z.string(), en: z.string() });

export const historyEventSchema = z.object({
  date: z.string(),
  type: z.enum(["usage", "insurance", "repair", "panel", "accident"]),
  description: localized,
  costKrw: z.number().optional(),
  parts: z.array(localized).optional(),
});

export const panelIds = ["hood", "roof", "trunk", "frontBumper", "rearBumper", "fenderFL", "fenderFR", "quarterRL", "quarterRR", "doorFL", "doorFR", "doorRL", "doorRR"] as const;
export const optionIds = ["navigation", "hipass", "rearCamera", "heatedSeat", "ventilatedSeat", "sunroof", "smartCruise", "hud", "blindSpot"] as const;

export const photoSchema = z.object({
  file: z.string(),
  title: z.string(),
  author: z.string(),
  license: z.string(),
  licenseUrl: z.string().nullable(),
  source: z.string(),
  attribution: z.string(),
});

export const carSchema = z.object({
  id: z.string(),
  plate: z.string(),
  brand: localized,
  model: localized,
  trim: localized,
  year: z.number(),
  mileageKm: z.number(),
  fuel: z.enum(["gasoline", "diesel", "lpg", "hybrid", "electric"]),
  bodyType: z.enum(["compact", "sedan", "suv", "van", "truck"]),
  color: localized,
  colorHex: z.string().regex(/^#[0-9a-f]{6}$/i),
  priceNewKrw: z.number(),
  monthlyFeeKrw: z.number(),
  status: z.enum(["available", "rented", "maintenance"]),
  location: z.object({ region: localized, lat: z.number(), lng: z.number() }),
  history: z.array(historyEventSchema),
  spec: z.object({
    engineCc: z.number().nullable(), // null for electric cars
    transmission: z.enum(["auto", "manual"]),
    drive: z.enum(["2wd", "4wd"]),
    seats: z.number(),
    interiorColor: localized,
    firstRegistered: z.string(),
  }),
  options: z.array(z.enum(optionIds)),
  care: z.object({
    oilChanged: z.string().nullable(), // "YYYY-MM"; null for electric cars
    acFilterChanged: z.string().nullable(),
    battery12v: z.string().nullable(),
    airQuality: z.enum(["good", "fresh", "veryFresh"]),
    tires: z.array(z.object({ pos: z.enum(["FL", "FR", "RL", "RR"]), mm: z.number(), kmLeft: z.number() })),
  }),
  // Statutory-inspection summary: only the panels that were repaired or replaced are listed.
  specSheet: z.array(z.object({ title: localized, items: z.array(localized) })), // standard equipment, by group
  packages: z.array(localized.extend({ priceKrw: z.number().int() })),
  inspection: z.object({
    inspectedOn: z.string(),
    opinion: localized.nullable(),
    exterior: z.partialRecord(z.enum(panelIds), z.enum(["sheet-metal", "replaced"])),
    frame: z.object({ sheetMetal: z.number().int(), replaced: z.number().int() }),
  }),
  insurance: z.object({
    ownDamageCount: z.number().int(),
    ownDamageAmountKrw: z.number().int(),
    flood: z.boolean(),
    ownerChanges: z.number().int(),
  }),
  photo: photoSchema.optional(),
});

const sheetGroup = z.object({ title: localized, items: z.array(localized) });
const packageItem = localized.extend({ priceKrw: z.number().int() });
const placeSchema = z.object({ region: localized, lat: z.number(), lng: z.number() });

// New-car model: a quote for a car that does not exist yet. No plate, condition or status.
export const modelSchema = z.object({
  id: z.string(),
  brand: localized,
  model: localized,
  year: z.number(),
  fuel: carSchema.shape.fuel,
  bodyType: carSchema.shape.bodyType,
  deliveryWeeks: z.number().int(), // estimated delivery
  trims: z.array(z.object({ id: z.string(), name: localized, priceNewKrw: z.number().int(), monthlyFeeKrw: z.number().int() })).min(1),
  specSheet: z.array(sheetGroup),
  packages: z.array(packageItem),
  photo: photoSchema.optional(),
});

// Commercial vehicle: one specific vehicle, rented (monthly fee) and/or sold (sale price).
export const commercialSchema = z
  .object({
    id: z.string(),
    plate: z.string(),
    brand: localized,
    model: localized,
    trim: localized,
    year: z.number(),
    mileageKm: z.number(),
    fuel: carSchema.shape.fuel,
    vehicleType: z.enum(["truck", "tractor", "bus", "special"]),
    tonnage: z.number().optional(), // payload in tons; a bus has none
    cargoBox: localized,
    axles: z.number().int(),
    monthlyFeeKrw: z.number().int().optional(),
    salePriceKrw: z.number().int().optional(),
    status: z.enum(["available", "rented", "sold"]),
    location: placeSchema,
    photo: photoSchema.optional(),
  })
  .refine((v) => v.monthlyFeeKrw !== undefined || v.salePriceKrw !== undefined, "needs a monthly fee or a sale price");

export const categories = ["new", "used", "commercial"] as const;
export type Category = (typeof categories)[number];

// Origin belongs to the brand (English name), never to a single car.
export const brandOrigin: Record<string, "domestic" | "imported"> = {
  Hyundai: "domestic", Kia: "domestic", Genesis: "domestic", "KG Mobility": "domestic", Renault: "domestic", Chevrolet: "domestic", "Tata Daewoo": "domestic",
  "Mercedes-Benz": "imported", BMW: "imported", Lexus: "imported", Audi: "imported", Volvo: "imported", Tesla: "imported",
};

export const termsSchema = z.object({
  placeholder: z.boolean(),
  services: z.array(localized),
  maintenance: z.object({ none: localized, basic: localized, premium: localized }),
  purchaseOption: z.object({ available: z.boolean(), note: localized }),
  accessories: z.array(localized),
  insurance: z.array(localized),
  documents: z.object({ individual: z.array(localized), business: z.array(localized) }),
});

export type Photo = z.infer<typeof photoSchema>;
export type Car = z.infer<typeof carSchema>;
export type NewModel = z.infer<typeof modelSchema>;
export type CommercialVehicle = z.infer<typeof commercialSchema>;
export type Terms = z.infer<typeof termsSchema>;
export type CarStatus = Car["status"];

// URL search params are untrusted input: anything invalid is dropped, not thrown.
export const feeBands = ["300000", "400000", "500000", "700000"] as const;

const opt = <T extends z.ZodTypeAny>(t: T) => t.optional().catch(undefined);

export const origins = ["domestic", "imported"] as const;

export const filtersSchema = z.object({
  category: opt(z.enum(categories)),
  origin: opt(z.enum(origins)),
  q: opt(z.string().trim().max(50)),
  brand: opt(z.string().trim().max(30)),
  status: opt(carSchema.shape.status),
  fuel: opt(carSchema.shape.fuel),
  bodyType: opt(carSchema.shape.bodyType),
  vehicleType: opt(commercialSchema.shape.vehicleType),
  maxFee: opt(z.enum(feeBands).transform(Number)),
  sort: opt(z.enum(["fee-asc", "fee-desc", "year-desc", "km-asc"])),
});

export type Filters = z.infer<typeof filtersSchema>;
