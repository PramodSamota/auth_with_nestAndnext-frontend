import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const accessToken = req.cookies.get("access_token");

  const isAuthPage =
    req.nextUrl.pathname === "/signin" || req.nextUrl.pathname === "/signup";

  if (!accessToken && !isAuthPage) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  if (accessToken && isAuthPage) {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/home", "/signin", "/signup"],
};
