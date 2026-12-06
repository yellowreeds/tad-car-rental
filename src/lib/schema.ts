import { z } from "zod";

export const historyEventSchema = z.object({
  date: z.string(),
  type: z.enum(["usage", "insurance", "repair", "panel", "accident"]),
  description: z.string(),
  costKrw: z.number().optional(),
  parts: z.array(z.string()).optional(),
});

export const carSchema = z.object({
  id: z.string(),
  plate: z.string(),
  brand: z.string(),
  model: z.string(),
  trim: z.string(),
  year: z.number(),
  mileageKm: z.number(),
  fuel: z.enum(["gasoline", "diesel", "lpg", "hybrid", "electric"]),
  bodyType: z.enum(["compact", "sedan", "suv", "van", "truck"]),
  color: z.string(),
  priceNewKrw: z.number(),
  monthlyFeeKrw: z.number(),
  status: z.enum(["available", "rented", "maintenance"]),
  location: z.object({ region: z.string(), lat: z.number(), lng: z.number() }),
  history: z.array(historyEventSchema),
});

export type Car = z.infer<typeof carSchema>;
export type CarStatus = Car["status"];
