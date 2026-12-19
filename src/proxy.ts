import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/pt-BR") {
    const url = request.nextUrl.clone();
    url.pathname = "/pt-br";
    return NextResponse.redirect(url);
  }
  if (pathname.startsWith("/pt-br/") && !pathname.startsWith("/pt-br/opengraph-image")) {
    const url = request.nextUrl.clone();
    url.pathname = "/pt-br";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/pt-BR", "/pt-br/:path*"] };
