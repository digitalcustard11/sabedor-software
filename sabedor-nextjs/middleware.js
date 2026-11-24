import { NextResponse } from "next/server";

// Basic-auth gate for /admin and /api/admin
export function middleware(req) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASS;
  if (!user || !pass) {
    return new NextResponse("Set ADMIN_USER and ADMIN_PASS in .env.local", { status: 503 });
  }
  const header = req.headers.get("authorization") || "";
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      const colonIdx = decoded.indexOf(":");
      if (colonIdx !== -1) {
        const u = decoded.slice(0, colonIdx);
        const p = decoded.slice(colonIdx + 1);
        if (u === user && p === pass) return NextResponse.next();
      }
    } catch (err) {
      // invalid base64
    }
  }
  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Sabedor Admin"' },
  });
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
