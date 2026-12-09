import type { Metadata } from "next";
import { NotFoundView } from "@/components/not-found-view";
import { pretendard } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "TAD 탑오토다이렉트 · 404" };

// A URL no route matches bypasses the layouts, so this brings its own <html> and styles.
export default function GlobalNotFound() {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <NotFoundView />
      </body>
    </html>
  );
}
