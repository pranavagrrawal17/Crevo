import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const { pathname } = req.nextUrl
    const isAuthenticated = !!req.auth

    // Protected routes
    const protectedPaths = ["/business", "/creator", "/manager"]
    const isProtected = protectedPaths.some((p) => pathname.startsWith(p))

    if (isProtected && !isAuthenticated) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    // Role-based access
    if (isAuthenticated && req.auth?.user?.role) {
        const role = req.auth.user.role.toLowerCase()
        if (pathname.startsWith("/business") && role !== "business") {
            return NextResponse.redirect(new URL(`/${role}`, req.url))
        }
        if (pathname.startsWith("/creator") && role !== "creator") {
            return NextResponse.redirect(new URL(`/${role}`, req.url))
        }
        if (pathname.startsWith("/manager") && role !== "manager") {
            return NextResponse.redirect(new URL(`/${role}`, req.url))
        }
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
