import { NextResponse } from "next/server";
import { withAuth } from "next-auth/middleware";
import type { NextRequest } from "next/server";

function isLegacyAdminRoute(pathname: string) {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function isProtectedAdminIRLRoute(pathname: string) {
  return (
    pathname.startsWith("/adminIRL/users") ||
    pathname.startsWith("/adminIRL/activity") ||
    pathname.startsWith("/adminIRL/settings")
  );
}

export default withAuth(
  function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const token = (request as any).nextauth?.token as { role?: string } | undefined;

    if (isLegacyAdminRoute(pathname)) {
      const nextPath = pathname.replace(/^\/admin/, "/adminIRL");
      return NextResponse.redirect(new URL(nextPath, request.url));
    }

    if (pathname.startsWith("/api/admin")) {
      if (!token || token.role !== "ADMIN") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
      return undefined;
    }

    if (isProtectedAdminIRLRoute(pathname)) {
      if (!token || token.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/adminIRL", request.url));
      }
    }

    return undefined;
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname;

        if (isLegacyAdminRoute(pathname)) {
          return true;
        }

        if (pathname.startsWith("/api/admin") || isProtectedAdminIRLRoute(pathname)) {
          return true;
        }

        return !!token;
      },
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin",
    "/admin/:path*",
    "/adminIRL/users/:path*",
    "/adminIRL/activity",
    "/adminIRL/settings",
    "/profile",
    "/profile/:path*",
    "/api/me",
    "/api/admin/:path*",
  ],
};
