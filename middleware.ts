import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher([
  '/board(.*)',
  '/select-org(.*)',
  '/organization(.*)'
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, orgId } = await auth();

  // 1. User belum login & akses rute private
  if (!userId && isProtectedRoute(req)) {
    return (await auth()).redirectToSignIn({ returnBackUrl: req.url });
  }

  // 2. Sudah login, di Landing Page, lempar ke dashboard
  if (userId && req.nextUrl.pathname === "/") {
    const path = orgId ? `/organization/${orgId}` : "/select-org";
    return NextResponse.redirect(new URL(path, req.url));
  }

  // 3. Sudah login, belum pilih org, tapi bukan di halaman seleksi
  if (userId && !orgId && req.nextUrl.pathname !== "/select-org") {
    return NextResponse.redirect(new URL("/select-org", req.url));
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};