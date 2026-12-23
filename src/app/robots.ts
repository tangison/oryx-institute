import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "../lib/titles";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/assets/aistudio/", "/documents-preview.html"],
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: ["/", "/llms.txt"],
        disallow: ["/api/", "/assets/aistudio/", "/documents-preview.html"],
      },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
