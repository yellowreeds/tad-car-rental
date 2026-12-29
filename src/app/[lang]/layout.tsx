import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { QuickQuoteFloat, QuickQuoteMobile } from "@/components/quick-quote";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { pretendard } from "@/app/fonts";
import { getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
import { SITE } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  const title = `TAD ${dict.brand.name}`;
  const description = dict.landing.subtitle;
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: title }];
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    openGraph: { title, description, siteName: title, locale: lang === "ko" ? "ko_KR" : "en_US", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${pretendard.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold">
          {lang === "ko" ? "본문으로 건너뛰기" : "Skip to content"}
        </a>
        <SiteHeader lang={lang} dict={getDictionary(lang)} />
        {children}
        <SiteFooter lang={lang} dict={getDictionary(lang)} />
        <Suspense>
          <QuickQuoteFloat lang={lang} dict={getDictionary(lang)} />
        </Suspense>
        <Suspense>
          <QuickQuoteMobile lang={lang} dict={getDictionary(lang)} />
        </Suspense>
      </body>
    </html>
  );
}
