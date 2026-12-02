import type { Lang } from "./i18n";
import { langPath } from "./i18n";
import { blogPosts } from "./blog";
import { faqs } from "./site";

export type SearchEntry = {
  title: string;
  group: string;
  excerpt: string;
  href: string;
  words: string;
};

const trim = (value: string, length = 110) =>
  value.length <= length ? value : `${value.slice(0, value.lastIndexOf(" ", length - 1)).trimEnd()}…`;

/** Search follows the new public map, including retained off-menu editorial pages. */
export function buildIndex(lang: Lang): SearchEntry[] {
  const path = (href: string) => langPath(lang, href);
  const pages: [string, string, string, string][] = [
    ["Ventures", "Pages", "Real businesses used as classrooms, including Corner Spa.", "/ventures"],
    ["Research", "Pages", "Research on how Namibian businesses price, hire, cooperate and survive.", "/research"],
    ["Practice", "Pages", "Practice camps where learners do the work.", "/practice"],
    ["Enquire", "Pages", "Send one enquiry to the Oryx office.", "/enquire"],
    ["Corner Spa", "Ventures", "An operating venture in Windhoek with Mendozer Investments.", "/ventures/corner-spa"],
    ["FAQ", "Off-menu", "Answers about Oryx Institute.", "/faq"],
  ];
  const entries = pages.map(([title, group, excerpt, href]) => ({
    title,
    group,
    excerpt,
    href: path(href),
    words: `${title} ${excerpt}`.toLowerCase(),
  }));

  for (const post of blogPosts) {
    const title = lang === "af" ? post.titleAf : post.title;
    const excerpt = lang === "af" ? post.descriptionAf : post.description;
    entries.push({ title, group: "Off-menu notes", excerpt: trim(excerpt), href: path(`/blog/${post.slug}`), words: `${title} ${excerpt}`.toLowerCase() });
  }
  for (const faq of faqs) {
    entries.push({ title: faq.q, group: "FAQ", excerpt: trim(faq.a), href: path("/faq"), words: `${faq.q} ${faq.a}`.toLowerCase() });
  }
  return entries;
}

export function searchIndex(index: SearchEntry[], query: string): SearchEntry[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0 || query.trim().length < 2) return [];
  return index
    .map((entry) => {
      let score = 0;
      for (const term of terms) {
        if (entry.title.toLowerCase() === term) score += 12;
        else if (entry.title.toLowerCase().startsWith(term)) score += 8;
        else if (entry.words.includes(term)) score += 2;
        else return { entry, score: -1 };
      }
      return { entry, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ entry }) => entry);
}
