// The only file that knows where car data lives. Swap the internals for a DB later.
import "server-only";
import cars from "../../data/cars.json";
import { carSchema, type Car } from "./schema";

const all: Car[] = carSchema.array().parse(cars);

export async function getCars(): Promise<Car[]> {
  return all;
}

export async function getCar(id: string): Promise<Car | undefined> {
  return all.find((c) => c.id === id);
}
