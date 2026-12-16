import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const protectedRoutes = [
        "/admin",
        "/doctor",
        "/patient",
    ];

    const isProtectedRoute = protectedRoutes.some(
        (route) =>
            pathname === route || pathname.startsWith(`${route}/`),
    );

    if (!isProtectedRoute) {
        return NextResponse.next();
    }

    // Temporary: session cookie verification will be added next.
    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*", "/doctor/:path*", "/patient/:path*"],
};