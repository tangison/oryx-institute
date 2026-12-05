import type { Locale } from "./router";

export interface SearchEntry {
  id: string;
  path: string;
  locale: Locale;
  group: string;
  title: string;
  excerpt: string;
  keywords: string;
}

export function searchEntries(
  entries: SearchEntry[],
  query: string,
  locale: Locale
): SearchEntry[] {
  const q = query.trim().toLowerCase();
  const scoped = entries.filter((e) => e.locale === locale);
  if (!q) return [];

  const tokens = q.split(/\s+/).filter(Boolean);

  return scoped
    .map((entry) => {
      const titleL = entry.title.toLowerCase();
      const groupL = entry.group.toLowerCase();
      const excerptL = entry.excerpt.toLowerCase();
      const kwL = entry.keywords.toLowerCase();
      const haystack = `${titleL} ${groupL} ${excerptL} ${kwL}`;

      const matchesAll = tokens.every((t) => haystack.includes(t));
      if (!matchesAll) return null;

      let score = 0;
      if (titleL === q) score += 100;
      if (titleL.includes(q)) score += 40;
      if (groupL.includes(q)) score += 20;
      if (excerptL.includes(q)) score += 15;
      for (const t of tokens) {
        if (titleL.includes(t)) score += 12;
        if (kwL.includes(t)) score += 6;
      }
      return { entry, score };
    })
    .filter((item): item is { entry: SearchEntry; score: number } => item !== null)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry);
}
