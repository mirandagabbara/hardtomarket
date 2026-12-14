import { NextResponse, type NextRequest } from "next/server";

// Redirect any URL with capital letters to its lowercase version (e.g. /RESOURCES -> /resources),
// so links posted with the wrong case land on the real page instead of a 404.
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  if (pathname !== pathname.toLowerCase()) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.toLowerCase();
    url.search = search;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  // Only run on page paths with an uppercase letter; skip assets, images and API routes.
  matcher: ["/((?!_next/|api/|og|images/|fonts/|feed|llms|favicon|.*\\.[a-zA-Z0-9]+$).*[A-Z].*)"],
};
