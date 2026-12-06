import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Chakra_Petch, Noto_Sans_KR } from "next/font/google";
import { getDictionary, hasLocale, locales } from "@/i18n/dictionaries";
import "../globals.css";

const body = Noto_Sans_KR({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Squared, technical numerals close to the lettering on the company card.
const display = Chakra_Petch({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display-face", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return { title: `TAD ${dict.brand.name}`, description: dict.hero.subtitle };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${body.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
