import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: ["/:path*"],
};

const SECURITY_HEADERS: Record<string, string> = {
  "X-DNS-Prefetch-Control": "on",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "X-Frame-Options": "SAMEORIGIN",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  // Basic CSP allowing self and next/image data
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "connect-src 'self'",
    "font-src 'self' data:",
    "frame-ancestors 'self'",
    "base-uri 'self'",
  ].join('; '),
};

export function middleware(req: NextRequest) {
  // Normalize trailing slash (remove)
  const url = req.nextUrl;
  if (url.pathname.endsWith('/') && url.pathname !== '/') {
    url.pathname = url.pathname.slice(0, -1);
    return NextResponse.redirect(url);
  }

  const res = NextResponse.next();
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => res.headers.set(key, value));
  return res;
}

