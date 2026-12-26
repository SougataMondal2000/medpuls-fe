import { NextResponse } from "next/server";
import { isExpired } from "@/lib/token";

// Every page requires login except these. New pages are protected by default.
const PUBLIC_PATHS = ["/", "/login", "/signup", "/privacy-policy"];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (PUBLIC_PATHS.includes(pathname)) return NextResponse.next();

  // Server actions check the session themselves (src/lib/serverApi.js), which
  // lets them redirect to the sign-in page properly.
  if (request.method === "POST" && request.headers.has("next-action")) {
    return NextResponse.next();
  }

  const token = request.cookies.get("token")?.value;
  if (token && !isExpired(token)) return NextResponse.next();

  const response = NextResponse.redirect(
    new URL("/login?reason=auth", request.url),
  );
  response.cookies.delete("token");
  response.cookies.delete("profile");
  return response;
}

export const config = {
  // Skip Next.js internals and static files (anything with a dot).
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
