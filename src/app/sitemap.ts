import type { MetadataRoute } from "next";
import { INSTITUTIONS } from "../data/site";
import { buildLocaleUrls, ROUTE_META } from "../lib/titles";

const HIGH_PRIORITY_ROUTES = new Set(["/", "/practice", "/research", "/ventures", "/announcements"]);

const ROUTE_MILESTONE_DATES: Record<string, string> = {
  "/": "2026-12-17T00:00:00Z",
  "/research": "2026-12-17T00:00:00Z",
  "/practice": "2026-12-07T00:00:00Z",
  "/ventures": "2026-12-17T00:00:00Z",
  "/ventures/corner-spa": "2026-12-17T00:00:00Z",
  "/blog/corner-spa": "2026-12-17T00:00:00Z",
  "/blog": "2026-12-17T00:00:00Z",
  "/register": "2026-12-17T00:00:00Z",
  "/status": "2026-11-13T00:00:00Z",
  "/announcements": "2026-12-17T00:00:00Z",
  "/brand": "2026-10-25T00:00:00Z",
  "/about": "2026-12-17T00:00:00Z",
  "/tangi": "2026-10-25T00:00:00Z",
  "/institutions": "2026-10-25T00:00:00Z",
  "/thanks": "2026-10-25T00:00:00Z",
  "/careers": "2026-11-13T00:00:00Z",
  "/links": "2026-12-07T00:00:00Z",
  "/faq": "2026-12-17T00:00:00Z",
  "/apply": "2026-12-07T00:00:00Z",
  "/portal": "2026-12-15T00:00:00Z",
  "/contact": "2026-12-07T00:00:00Z",
  "/legal/privacy": "2026-12-07T00:00:00Z",
  "/legal/terms": "2026-12-07T00:00:00Z",
  "/legal/cookies": "2026-12-07T00:00:00Z",
  "/legal/refund-policy": "2026-12-07T00:00:00Z",
  "/legal/accessibility": "2026-12-07T00:00:00Z",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultMilestone = "2026-10-25T00:00:00Z";
  const basePaths = [
    ...Object.keys(ROUTE_META).filter((path) => path !== "/corner-spa" && path !== "/portal"),
    ...INSTITUTIONS.en.map((item) => `/institutions/${item.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const basePath of basePaths) {
    const urls = buildLocaleUrls(basePath);
    const lastModified = new Date(ROUTE_MILESTONE_DATES[basePath] ?? defaultMilestone);
    const priority = basePath === "/" ? 1.0 : HIGH_PRIORITY_ROUTES.has(basePath) ? 0.9 : 0.7;
    const changeFrequency =
      basePath === "/" || basePath === "/announcements" || basePath === "/status"
        ? "weekly"
        : "monthly";
    const alternates = {
      languages: {
        en: urls.en,
        af: urls.af,
        "x-default": urls.xDefault,
      },
    };

    entries.push(
      {
        url: urls.en,
        lastModified,
        changeFrequency,
        priority,
        alternates,
      },
      {
        url: urls.af,
        lastModified,
        changeFrequency,
        priority: Number((priority * 0.95).toFixed(2)),
        alternates,
      }
    );
  }

  return entries;
}
