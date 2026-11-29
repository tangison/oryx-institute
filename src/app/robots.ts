import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        /* The wildcard above is the effective permission for every
         * current and future crawler. This explicit list documents the
         * major web, answer-engine and Chinese discovery agents Oryx
         * actively welcomes; it does not restrict any other bot. */
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Googlebot-News",
          "Googlebot-Video",
          "GoogleOther",
          "Google-Extended",
          "Bingbot",
          "AdIdxBot",
          "DuckDuckBot",
          "YandexBot",
          "Baiduspider",
          "Bytespider",
          "Sogou spider",
          "360Spider",
          "PetalBot",
          "Applebot",
          "Applebot-Extended",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "PerplexityBot",
          "Perplexity-User",
          "CCBot",
          "Amazonbot",
          "Meta-ExternalAgent",
          "Meta-ExternalFetcher",
          "FacebookBot",
          "cohere-ai",
        ],
        allow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
