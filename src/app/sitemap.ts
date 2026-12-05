import type { MetadataRoute } from "next";
import { INSTITUTIONS } from "../data/site";
import { buildLocaleUrls, ROUTE_META } from "../lib/titles";

const HIGH_PRIORITY_ROUTES = new Set(["/", "/practice", "/research", "/ventures", "/announcements"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-05T00:00:00Z");
  const basePaths = [
    ...Object.keys(ROUTE_META),
    ...INSTITUTIONS.en.map((item) => `/institutions/${item.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const basePath of basePaths) {
    const urls = buildLocaleUrls(basePath);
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
