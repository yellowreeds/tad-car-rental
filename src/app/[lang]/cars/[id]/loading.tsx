// What a detail page looks like while it loads: the same grid, as quiet blocks, so the page does not jump when it arrives.
const block = "animate-pulse rounded-md bg-muted";

export default function Loading() {
  return (
    <main id="main" role="status" aria-busy="true" className="mx-auto w-full max-w-7xl flex-1 px-4 pb-28 pt-6 lg:pb-20">
      <span className="sr-only">불러오는 중 · Loading</span>
      <div className={`${block} h-5 w-24`} />
      <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22.5rem] xl:gap-10">
        <div className="min-w-0">
          <div className={`${block} h-6 w-28`} />
          <div className={`${block} mt-4 h-10 w-2/3 max-w-md`} />
          <div className={`${block} mt-3 h-5 w-1/3 max-w-xs`} />
          <div className={`${block} mt-8 aspect-[16/10] w-full rounded-lg`} />
          <div className="mt-8 space-y-3">
            <div className={`${block} h-5 w-full`} />
            <div className={`${block} h-5 w-5/6`} />
            <div className={`${block} h-5 w-2/3`} />
          </div>
        </div>
        <div className={`${block} hidden h-96 rounded-lg lg:block`} />
      </div>
    </main>
  );
}
