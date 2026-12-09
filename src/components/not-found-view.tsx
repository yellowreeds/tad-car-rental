import Link from "next/link";
import { LogoMark } from "./logo";

// Shown for unknown pages. The visitor's language is not known here, so it speaks both.
export function NotFoundView() {
  return (
    <>
      <header className="on-dark border-b border-white/15 bg-brand-blue text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4">
          <LogoMark light className="h-7" />
        </div>
      </header>
      <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-20">
        <p className="tnum text-6xl font-extrabold tracking-tight text-brand-blue">404</p>
        <h1 className="mt-4 text-3xl font-extrabold leading-snug tracking-tight text-brand-ink [text-wrap:balance] sm:text-4xl">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-2 text-lg text-brand-ink/80">Page not found</p>
        <p className="mt-6 max-w-xl leading-relaxed text-brand-ink/80">
          주소가 바뀌었거나 없는 페이지입니다. 홈에서 차량을 찾아보세요. 문의는 <a href="tel:15226373" className="tnum font-bold text-primary underline">1522-6373</a>으로 연락해 주세요.
          <br />
          The address may have changed or the page does not exist. Start from the home page, or call <span className="tnum font-bold">1522-6373</span>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/ko" className="btn !h-12 !px-7">홈으로</Link>
          <Link href="/en" className="inline-flex h-12 items-center rounded-md border border-input px-7 font-semibold hover:border-brand-blue hover:text-primary">Home (English)</Link>
        </div>
      </main>
    </>
  );
}
