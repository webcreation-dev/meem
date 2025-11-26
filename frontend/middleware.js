import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth(async (request) => {
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    if (request.auth) {
      const hasRole = request.auth?.user?.roles.some(role => [ 'SECRETARY', 'COMITY', 'MINISTRY', 'DIRECTION' ].includes(role));
      if (hasRole) {
        return NextResponse.next();
      } else {
        return NextResponse.redirect(new URL("/unauthorized", request.url));
      }
    } else {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  if (request.nextUrl.pathname.startsWith("/unauthorized")) {
    if (request.auth && request.auth.isActive) {
      return NextResponse.next();
    } else {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }
});

export const config = {
  // Matcher ignoring /_next/ and /api/
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};
