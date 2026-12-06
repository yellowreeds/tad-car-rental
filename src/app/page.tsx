import { getCars } from "@/lib/data";

export default async function Home() {
  const cars = await getCars();
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="text-2xl font-bold">Car Rental</h1>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {cars.map((c) => (
          <li key={c.id} className="rounded-lg border p-4">
            <div className="font-semibold">{c.brand} {c.model}</div>
            <div className="text-sm text-muted-foreground">{c.year} · {c.mileageKm.toLocaleString()}km</div>
            <div className="mt-1 font-bold">월 {c.monthlyFeeKrw.toLocaleString()}원</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
