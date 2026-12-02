import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

export type BlogImageMeta = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  titleAf: string;
  description: string;
  descriptionAf: string;
  dateISO: string;
  dateHuman: string;
  dateHumanAf: string;
  ogImage: string;
  ogImageAlt: string;
  images: Record<string, BlogImageMeta>;
  bodyEn: string;
  bodyAf: string;
  languages: readonly Lang[];
};

/** Retained off-menu: this route keeps the Corner Spa search history live. */
export const blogPosts: BlogPost[] = [
  {
    slug: "corner-spa",
    title: "Corner Spa: an Oryx Institute venture",
    titleAf: "Corner Spa: ’n Oryx Institute-venture",
    description:
      "Corner Spa is an operating Oryx Institute venture in Windhoek with Mendozer Investments.",
    descriptionAf:
      "Corner Spa is ’n bedrywige Oryx Institute-venture in Windhoek met Mendozer Investments.",
    dateISO: "2026-11-05",
    dateHuman: "5 November 2026",
    dateHumanAf: "5 November 2026",
    ogImage: "/corner-spa/hero-wide.jpg",
    ogImageAlt: "Corner Spa",
    images: {},
    bodyEn: `
# Corner Spa: an Oryx Institute venture

Corner Spa is an operating Oryx Institute venture in Windhoek with Mendozer Investments. It has real customers, real prices and real problems.

The menu has four massages, two nail treatments and six waxing services. Bookings are on WhatsApp. Prices are live at [spa.mendozer.com](https://spa.mendozer.com).
`,
    bodyAf: `
# Corner Spa: ’n Oryx Institute-venture

Corner Spa is ’n bedrywige Oryx Institute-venture in Windhoek met Mendozer Investments. Dit het werklike kliënte, werklike pryse en werklike probleme.

Die spyskaart het vier masserings, twee naelbehandelings en ses wasbehandelings. Besprekings is op WhatsApp. Pryse is by [spa.mendozer.com](https://spa.mendozer.com).
`,
    languages: ["en", "af"],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function hasCompletePostTranslation(post: BlogPost, lang: Lang): boolean {
  return post.languages.includes(lang);
}

export function absoluteImageUrl(src: string): string {
  return `${site.url}${src}`;
}
