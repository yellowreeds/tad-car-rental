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

export const termsSchema = z.object({
  placeholder: z.boolean(),
  services: z.array(localized),
  maintenance: z.object({ none: localized, basic: localized, premium: localized }),
  purchaseOption: z.object({ available: z.boolean(), note: localized }),
  accessories: z.array(localized),
  insurance: z.array(localized),
  documents: z.object({ individual: z.array(localized), business: z.array(localized) }),
});

export type Car = z.infer<typeof carSchema>;
export type Terms = z.infer<typeof termsSchema>;
export type CarStatus = Car["status"];

// URL search params are untrusted input: anything invalid is dropped, not thrown.
export const feeBands = ["300000", "400000", "500000", "700000"] as const;

const opt = <T extends z.ZodTypeAny>(t: T) => t.optional().catch(undefined);

export const filtersSchema = z.object({
  q: opt(z.string().trim().max(50)),
  brand: opt(z.string().trim().max(30)),
  status: opt(carSchema.shape.status),
  fuel: opt(carSchema.shape.fuel),
  bodyType: opt(carSchema.shape.bodyType),
  maxFee: opt(z.enum(feeBands).transform(Number)),
  sort: opt(z.enum(["fee-asc", "fee-desc", "year-desc", "km-asc"])),
});

export type Filters = z.infer<typeof filtersSchema>;
