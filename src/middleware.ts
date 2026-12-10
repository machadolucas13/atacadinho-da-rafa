import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { verifySession } from "@/lib/session-token";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/admin" || pathname === "/admin/login") return NextResponse.next();
  if (pathname.startsWith("/admin/") || pathname.startsWith("/api/admin/")) {
    const cookie = request.cookies.get("admin_session")?.value;
    if (await verifySession(process.env.ADMIN_SECRET, cookie)) return NextResponse.next();
    return pathname.startsWith("/api/")
      ? NextResponse.json({ error: "Não autorizado" }, { status: 401 })
      : NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (pathname === "/" || pathname === "") {
    const acceptLanguage = request.headers.get("accept-language") || "";
    const isPortuguese = acceptLanguage.toLowerCase().startsWith("pt");

    const destination = isPortuguese ? "/pt" : "/en";

    return NextResponse.redirect(new URL(destination, request.url), 302);
  }

  const localePattern = /^\/(en|pt)(\/|$)/;
  if (!localePattern.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/pt${pathname}`;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/(en|pt)/:path*",
    "/admin/:path*",
    "/api/admin/:path*",
  ],
};

