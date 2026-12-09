import type { NextConfig } from "next";

const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

const apiHost = new URL(API).host;

// Enforced now: directives that can't break a page.
const CSP = "object-src 'none'; base-uri 'self'; frame-ancestors 'self'";
// ponytail: report-only until the browser console on home, product, checkout (Razorpay) and
// live (Agora) shows no violations; then merge into CSP. Next's own inline scripts need
// 'unsafe-inline' unless a middleware adds nonces, which would make every page dynamic.
const CSP_REPORT = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://checkout.razorpay.com",
  `connect-src 'self' https://${apiHost} wss://${apiHost} https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net https://*.facebook.com https://connect.facebook.net https://*.razorpay.com https://*.agora.io wss://*.agora.io https://*.sd-rtn.com wss://*.sd-rtn.com https://*.b-cdn.net`,
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "frame-src https://*.razorpay.com https://www.googletagmanager.com https://td.doubleclick.net",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "form-action 'self' https://*.razorpay.com",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // This site uses its own camera and microphone (seller live studio) and location ("Use my location").
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=(self)" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Content-Security-Policy", value: CSP },
  { key: "Content-Security-Policy-Report-Only", value: CSP_REPORT },
];

const nextConfig: NextConfig = {
  experimental: {
    // Uploads reach the backend through the rewrite below, and Next cuts proxied
    // bodies off at 10 MB by default, which breaks multi-photo products and Bit
    // videos (the backend allows 50 MB). Photos are also shrunk in the browser.
    // ponytail: the proxy holds up to this much per upload in memory. If that ever bites,
    // move Bit videos to the signed GET /bits/video-upload (Bunny Stream). Never use
    // /product/upload-tokens or /bits/upload-token: they hand out the storage key (B-41).
    middlewareClientMaxBodySize: "60mb",
  },
  images: {
    // Bunny resizes on its edge; see src/lib/image-loader.ts for why the server doesn't.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Cards top out around 224px CSS width; these are the widths requested from the CDN.
    imageSizes: [64, 128, 256, 384],
    deviceSizes: [640, 828, 1080, 1920],
  },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Proxy API calls to the Express backend so the browser talks same-origin
  // and the JWT flows without CORS gymnastics. Destination host is fixed.
  async rewrites() {
    // Proxy both API versions so browser calls stay same-origin (no CORS).
    return [{ source: "/api/:path*", destination: `${API}/api/:path*` }];
  },
};

export default nextConfig;
