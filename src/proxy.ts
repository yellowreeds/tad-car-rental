import { NextResponse, type NextRequest } from "next/server";
import { hasLocale } from "@/i18n/dictionaries";

// Korean is the default; English only when the browser asks for it first.
function pickLocale(req: NextRequest) {
  const first = req.headers.get("accept-language")?.split(",")[0]?.trim().slice(0, 2);
  return first && hasLocale(first) ? first : "ko";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const segment = pathname.split("/")[1];
  if (hasLocale(segment)) return;
  req.nextUrl.pathname = `/${pickLocale(req)}${pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
