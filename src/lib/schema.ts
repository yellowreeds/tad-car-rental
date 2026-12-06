import { z } from "zod";

export const historyEventSchema = z.object({
  date: z.string(),
  type: z.enum(["usage", "insurance", "repair", "panel", "accident"]),
  description: z.string(),
  costKrw: z.number().optional(),
  parts: z.array(z.string()).optional(),
});

const localized = z.object({ ko: z.string(), en: z.string() });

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
  priceNewKrw: z.number(),
  monthlyFeeKrw: z.number(),
  status: z.enum(["available", "rented", "maintenance"]),
  location: z.object({ region: localized, lat: z.number(), lng: z.number() }),
  history: z.array(historyEventSchema),
});

export type Car = z.infer<typeof carSchema>;
export type CarStatus = Car["status"];

// URL search params are untrusted input: anything invalid is dropped, not thrown.
export const feeBands = ["300000", "400000", "500000", "700000"] as const;

const opt = <T extends z.ZodTypeAny>(t: T) => t.optional().catch(undefined);

export const filtersSchema = z.object({
  q: opt(z.string().trim().max(50)),
  fuel: opt(carSchema.shape.fuel),
  bodyType: opt(carSchema.shape.bodyType),
  maxFee: opt(z.enum(feeBands).transform(Number)),
  sort: opt(z.enum(["fee-asc", "fee-desc", "year-desc", "km-asc"])),
});

export type Filters = z.infer<typeof filtersSchema>;
