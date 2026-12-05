import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
        },
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000",
        },
      ],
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
  ],
  redirects: async () => [
    { source: "/spa", destination: "/corner-spa", permanent: true },
    { source: "/cornerspa", destination: "/corner-spa", permanent: true },
    { source: "/af/spa", destination: "/af/corner-spa", permanent: true },
    { source: "/af/cornerspa", destination: "/af/corner-spa", permanent: true },
    { source: "/privacy", destination: "/legal/privacy", permanent: true },
    { source: "/terms", destination: "/legal/terms", permanent: true },
    { source: "/af/privacy", destination: "/af/legal/privacy", permanent: true },
    { source: "/af/terms", destination: "/af/legal/terms", permanent: true },
    { source: "/zh", destination: "/", permanent: true },
    { source: "/zh/:path*", destination: "/:path*", permanent: true },
  ],
};

export default nextConfig;
