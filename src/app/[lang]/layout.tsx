import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_KR } from "next/font/google";
import { fill, getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
import "../globals.css";

// Apple devices use their own system fonts first; these two cover everyone else.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const kr = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-kr", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  const title = `TAD ${dict.brand.name}`;
  const description = fill(dict.hero.subtitle, { count: 12 });
  return { title, description, openGraph: { title, description, locale: lang === "ko" ? "ko_KR" : "en_US", type: "website" } };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${kr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold">
          {lang === "ko" ? "본문으로 건너뛰기" : "Skip to content"}
        </a>
        {children}
      </body>
    </html>
  );
}
