import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { LANGS, langPath, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

type Page = { path: string; priority: number; changeFrequency: "monthly" | "yearly"; languages?: readonly Lang[] };

/**
 * Every restored public page remains discoverable. Blog and FAQ stay
 * off the primary menu, but remain in the map for readers and search.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: Page[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/ventures", priority: 0.9, changeFrequency: "monthly" },
    { path: "/research", priority: 0.9, changeFrequency: "monthly" },
    { path: "/practice", priority: 0.9, changeFrequency: "monthly" },
    { path: "/practice/safety-officer-course", priority: 0.4, changeFrequency: "yearly" },
    { path: "/enquire", priority: 0.8, changeFrequency: "monthly" },
    { path: "/apply", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/brand", priority: 0.4, changeFrequency: "yearly" },
    { path: "/careers", priority: 0.4, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
    { path: "/register", priority: 0.5, changeFrequency: "monthly" },
    { path: "/status", priority: 0.5, changeFrequency: "monthly" },
    { path: "/links", priority: 0.3, changeFrequency: "yearly" },
    { path: "/legal/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/legal/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/ventures/corner-spa", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.6, changeFrequency: "yearly" },
    ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, priority: 0.6, changeFrequency: "yearly" as const, languages: post.languages })),
    { path: "/faq", priority: 0.5, changeFrequency: "yearly" },
  ];

  return pages.flatMap((page) => {
    const languages = page.languages ?? LANGS;
    const english = `${site.url}${langPath("en", page.path)}`;
    const afrikaans = `${site.url}${langPath("af", page.path)}`;
    return languages.map((lang) => ({
      url: `${site.url}${langPath(lang, page.path)}`,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      ...(languages.length === 2 ? { alternates: { languages: { en: english, af: afrikaans, "x-default": english } } } : {}),
    }));
  });
}
