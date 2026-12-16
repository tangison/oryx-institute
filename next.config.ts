import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

function buildCsp(frameSrc: string): string {
  const scriptSrc = isDev
    ? "'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com"
    : "'self' 'unsafe-inline' https://va.vercel-scripts.com";
  const connectSrc = isDev
    ? "'self' ws: wss: https://vitals.vercel-insights.com"
    : "'self' https://vitals.vercel-insights.com";
  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src ${connectSrc}`,
    `frame-src ${frameSrc}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
    "frame-ancestors 'self'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ];
  return directives.join("; ");
}

const DEFAULT_CSP = buildCsp("'none'");
const CORNER_SPA_CSP = buildCsp("https://spa.mendozer.com");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [64, 128, 256, 384, 512],
    qualities: [75, 82],
    minimumCacheTTL: 31536000,
  },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: DEFAULT_CSP },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), geolocation=(), microphone=(), payment=(), usb=(), browsing-topics=()",
        },
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ],
    },
    {
      source: "/corner-spa",
      headers: [{ key: "Content-Security-Policy", value: CORNER_SPA_CSP }],
    },
    {
      source: "/ventures/corner-spa",
      headers: [{ key: "Content-Security-Policy", value: CORNER_SPA_CSP }],
    },
    {
      source: "/af/corner-spa",
      headers: [{ key: "Content-Security-Policy", value: CORNER_SPA_CSP }],
    },
    {
      source: "/af/ventures/corner-spa",
      headers: [{ key: "Content-Security-Policy", value: CORNER_SPA_CSP }],
    },
    {
      source: "/:path*",
      has: [
        {
          type: "host",
          value: "^(?!(?:oryxinstitute\\.org|www\\.oryxinstitute\\.org|localhost)(?::\\d+)?$).+",
        },
      ],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
    {
      source: "/af/:path*",
      headers: [{ key: "Content-Language", value: "af-NA" }],
    },
    {
      source: "/images/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/fonts/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/brand/:path*",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
  ],
  redirects: async () => [
    { source: "/en", destination: "/", permanent: true },
    { source: "/en/:path*", destination: "/:path*", permanent: true },
    { source: "/programmes", destination: "/status", permanent: true },
    { source: "/af/programmes", destination: "/af/status", permanent: true },
    { source: "/bulletin", destination: "/announcements", permanent: true },
    { source: "/af/bulletin", destination: "/af/announcements", permanent: true },
    { source: "/resources", destination: "/research", permanent: true },
    { source: "/af/resources", destination: "/af/research", permanent: true },
    { source: "/accessibility", destination: "/legal/accessibility", permanent: true },
    { source: "/af/accessibility", destination: "/af/legal/accessibility", permanent: true },
    { source: "/spa", destination: "/corner-spa", permanent: true },
    { source: "/cornerspa", destination: "/corner-spa", permanent: true },
    { source: "/af/spa", destination: "/af/corner-spa", permanent: true },
    { source: "/af/cornerspa", destination: "/af/corner-spa", permanent: true },
    { source: "/privacy", destination: "/legal/privacy", permanent: true },
    { source: "/privacy-policy", destination: "/legal/privacy", permanent: true },
    { source: "/terms", destination: "/legal/terms", permanent: true },
    { source: "/terms-of-service", destination: "/legal/terms", permanent: true },
    { source: "/cookies", destination: "/legal/cookies", permanent: true },
    { source: "/cookie-policy", destination: "/legal/cookies", permanent: true },
    { source: "/refund-policy", destination: "/legal/refund-policy", permanent: true },
    { source: "/policy", destination: "/legal/refund-policy", permanent: true },
    { source: "/af/privacy", destination: "/af/legal/privacy", permanent: true },
    { source: "/af/privacy-policy", destination: "/af/legal/privacy", permanent: true },
    { source: "/af/terms", destination: "/af/legal/terms", permanent: true },
    { source: "/af/terms-of-service", destination: "/af/legal/terms", permanent: true },
    { source: "/af/cookies", destination: "/af/legal/cookies", permanent: true },
    { source: "/af/cookie-policy", destination: "/af/legal/cookies", permanent: true },
    { source: "/af/refund-policy", destination: "/af/legal/refund-policy", permanent: true },
    { source: "/af/policy", destination: "/af/legal/refund-policy", permanent: true },
    { source: "/staff", destination: "/tangi", permanent: true },
    { source: "/af/staff", destination: "/af/tangi", permanent: true },
  ],
};

export default nextConfig;
