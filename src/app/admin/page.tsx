import { getCars } from "@/lib/data";

export default async function AdminPage() {
  const cars = await getCars();
  const count = (s: string) => cars.filter((c) => c.status === s).length;
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="text-2xl font-bold">Admin</h1>
      <p className="mt-2">
        Available {count("available")} · Rented {count("rented")} · Maintenance {count("maintenance")}
      </p>
    </main>
  );
}
