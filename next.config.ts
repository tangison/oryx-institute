import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const configuredProductionHost = process.env.PRODUCTION_HOST;
const productionHosts = configuredProductionHost
  ? [configuredProductionHost, `www.${configuredProductionHost}`, "localhost"]
  : ["oryxinstitute.org", "www.oryxinstitute.org", "localhost"];
const productionHostPattern = productionHosts
  .map((host) => host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  .map((host) => `${host}(?::\\d+)?`)
  .join("|");

/**
 * Oryx Institute · rebuild-hbr (Kinfolk / HBR register).
 *
 * - MDX compiles the /news feed (content/news/*.mdx); nothing else.
 * - Images: AVIF + WebP variants at quality 62, 75 or 80, chosen per visual role.
 * - Redirects keep every URL printed since the first site stable:
 *   /announcements moved into /news, /compare folded into /programmes,
 *   /people and the imagery disclaimer folded into /about, and the old
 *   form thank-you folded into /apply (the enquiry composer is mailto now).
 */

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048],
    qualities: [62, 75, 80],
  },
  /* The proxy also marks previews noindex. Keep this host-level rule as
     a response-header backstop when a dynamic server component consumes
     request headers, which can otherwise prevent the proxy header from
     reaching the final response. */
  headers: () => [
    {
      source: "/:path*",
      headers: [
        /* The policy permits the one public cross-origin frame and the
           framework's inline bootstraps. It intentionally grants no
           browser permissions and prevents this site being framed by
           another origin. HSTS belongs at the HTTPS production edge once
           its domain and subdomain coverage are confirmed. */
        {
          key: "Content-Security-Policy",
          value:
            "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' mailto:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-src https://spa.mendozer.com; worker-src 'self' blob:",
        },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
        },
      ],
    },
    {
      source: "/:path*",
      has: [
        {
          type: "host",
          value: `^(?!(?:${productionHostPattern})$).+`,
        },
      ],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
  ],
  redirects: () => [
    /* One public funnel: Enquire. */
    { source: "/apply", destination: "/enquire", permanent: true },
    { source: "/apply/:path*", destination: "/enquire", permanent: true },
    { source: "/af/apply", destination: "/af/enquire", permanent: true },
    { source: "/af/apply/:path*", destination: "/af/enquire", permanent: true },

    /* One Corner Spa explanation; the live prices and booking stay on the spa. */
    { source: "/corner-spa", destination: "/ventures/corner-spa", permanent: true },
    { source: "/corner-spa/", destination: "/ventures/corner-spa", permanent: true },
    { source: "/spa", destination: "/ventures/corner-spa", permanent: true },
    { source: "/cornerspa", destination: "/ventures/corner-spa", permanent: true },
    { source: "/af/corner-spa", destination: "/af/ventures/corner-spa", permanent: true },
    { source: "/af/corner-spa/", destination: "/af/ventures/corner-spa", permanent: true },
    { source: "/af/spa", destination: "/af/ventures/corner-spa", permanent: true },
    { source: "/af/cornerspa", destination: "/af/ventures/corner-spa", permanent: true },

    /* Retained editorial routes now point to the pages that own their subject. */
    { source: "/news", destination: "/blog", permanent: true },
    { source: "/announcements", destination: "/blog", permanent: true },
    { source: "/bulletin", destination: "/research", permanent: true },
    { source: "/tools", destination: "/research", permanent: true },
    { source: "/programmes", destination: "/practice", permanent: true },
    { source: "/compare", destination: "/practice", permanent: true },
    { source: "/schools", destination: "/practice", permanent: true },
    { source: "/af/news", destination: "/af/blog", permanent: true },
    { source: "/af/announcements", destination: "/af/blog", permanent: true },
    { source: "/af/bulletin", destination: "/af/research", permanent: true },
    { source: "/af/tools", destination: "/af/research", permanent: true },
    { source: "/af/programmes", destination: "/af/practice", permanent: true },
    { source: "/af/compare", destination: "/af/practice", permanent: true },
    { source: "/af/schools", destination: "/af/practice", permanent: true },

    /* Removed duplicate or unsupported pages. */
    { source: "/about", destination: "/", permanent: true },
    { source: "/brand", destination: "/", permanent: true },
    { source: "/status", destination: "/", permanent: true },
    { source: "/register", destination: "/", permanent: true },
    { source: "/thanks", destination: "/", permanent: true },
    { source: "/tangi", destination: "/", permanent: true },
    { source: "/institutions/:path*", destination: "/", permanent: true },
    { source: "/careers/:path*", destination: "/enquire", permanent: true },
    { source: "/contact", destination: "/enquire", permanent: true },
    { source: "/links", destination: "/enquire", permanent: true },
    { source: "/legal/:path*", destination: "/enquire", permanent: true },
    { source: "/privacy", destination: "/enquire", permanent: true },
    { source: "/terms", destination: "/enquire", permanent: true },
    { source: "/people", destination: "/", permanent: true },
    { source: "/disclaimer", destination: "/", permanent: true },
    { source: "/thank-you", destination: "/enquire", permanent: true },
    { source: "/af/about", destination: "/af", permanent: true },
    { source: "/af/brand", destination: "/af", permanent: true },
    { source: "/af/status", destination: "/af", permanent: true },
    { source: "/af/register", destination: "/af", permanent: true },
    { source: "/af/thanks", destination: "/af", permanent: true },
    { source: "/af/tangi", destination: "/af", permanent: true },
    { source: "/af/institutions/:path*", destination: "/af", permanent: true },
    { source: "/af/careers/:path*", destination: "/af/enquire", permanent: true },
    { source: "/af/contact", destination: "/af/enquire", permanent: true },
    { source: "/af/links", destination: "/af/enquire", permanent: true },
    { source: "/af/legal/:path*", destination: "/af/enquire", permanent: true },
    { source: "/af/privacy", destination: "/af/enquire", permanent: true },
    { source: "/af/terms", destination: "/af/enquire", permanent: true },
    { source: "/af/people", destination: "/af", permanent: true },
    { source: "/af/disclaimer", destination: "/af", permanent: true },
    { source: "/af/thank-you", destination: "/af/enquire", permanent: true },

    { source: "/zh", destination: "/", permanent: true },
    { source: "/zh/:path*", destination: "/:path*", permanent: true },
  ],
};

const withMDX = createMDX({
  // The news MDX files are prose: no remark/rehype plugins are needed,
  // and none are added — the compile step stays build-time only.
  options: {},
});

export default withMDX(nextConfig);
