import {
  ANNOUNCEMENTS_DATA,
  CORNER_SPA_PRICES,
  FAQ_ITEMS,
  INSTITUTIONS,
  OFFICE_CONTACT,
  RESEARCH_NOTES,
  SOCIAL_CHANNELS,
  type FaqItem,
} from "../data/site";
import type { Locale } from "./router";
import { buildCanonicalPath, ROUTE_META, SITE_ORIGIN } from "./titles";

export function buildOrganizationSchema() {
  const sameAs = SOCIAL_CHANNELS.map((item) => item.href).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "Oryx Polytechnic Institute",
        alternateName: "Oryx Institute",
        legalName: "Oryx Polytechnic Institute CC/2026/12517",
        url: SITE_ORIGIN,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/brand/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/brand/og-default.png`,
          width: 1200,
          height: 630,
        },
        email: OFFICE_CONTACT.email,
        telephone: OFFICE_CONTACT.phoneHref.replace(/^tel:/, ""),
        description:
          "Namibian polytechnic in preparation running Owner's Desk business counselling, primary market research and operating ventures in Windhoek while working toward NTA registration.",
        founder: {
          "@id": `${SITE_ORIGIN}/#founder`,
        },
        foundingLocation: {
          "@type": "Place",
          name: "Windhoek, Namibia",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Windhoek",
          addressCountry: "NA",
        },
        areaServed: {
          "@type": "Country",
          name: "Namibia",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: OFFICE_CONTACT.email,
            telephone: OFFICE_CONTACT.phoneHref.replace(/^tel:/, ""),
            areaServed: "NA",
            availableLanguage: ["English", "Afrikaans"],
          },
        ],
        knowsAbout: [
          "Namibian business counselling",
          "Primary market research in Namibia",
          "Venture operations and unit economics",
          "Namibia Training Authority registration standards",
        ],
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: SITE_ORIGIN,
        name: "Oryx Institute",
        alternateName: "Oryx Polytechnic Institute",
        inLanguage: ["en", "af-NA"],
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_ORIGIN}/#founder`,
        name: "Tangi Iigonda",
        url: `${SITE_ORIGIN}/tangi`,
        image: `${SITE_ORIGIN}/images/founder/tangi-founder-editorial-crop.webp`,
        jobTitle:
          "Founder of Oryx Institute; Founder and Director of Tangison Technologies",
        worksFor: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
        sameAs: [
          "https://linkedin.com/in/tangi47",
          "https://tangison.com/company",
        ],
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  basePath: string,
  pageTitle: string,
  locale: Locale
) {
  const prefix = locale === "af" ? "/af" : "";
  const homeUrl = `${SITE_ORIGIN}${prefix || "/"}`;
  const clean = basePath === "/" ? "" : basePath.replace(/\/+$/, "");
  const pageUrl = `${SITE_ORIGIN}${prefix}${clean || (prefix ? "" : "/")}`;

  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: locale === "af" ? "Tuis" : "Home",
      item: homeUrl,
    },
  ];

  if (clean.startsWith("/institutions/")) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: locale === "af" ? "Instellings" : "Institutions",
      item: `${SITE_ORIGIN}${prefix}/institutions`,
    });
    items.push({
      "@type": "ListItem",
      position: 3,
      name: pageTitle,
      item: pageUrl,
    });
  } else if (clean.startsWith("/blog/")) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: `${SITE_ORIGIN}${prefix}/blog`,
    });
    items.push({
      "@type": "ListItem",
      position: 3,
      name: pageTitle,
      item: pageUrl,
    });
  } else if (clean) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: pageTitle,
      item: pageUrl,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildPersonSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_ORIGIN}/#founder`,
    name: "Tangi Iigonda",
    url: `${SITE_ORIGIN}${locale === "af" ? "/af/tangi" : "/tangi"}`,
    image: `${SITE_ORIGIN}/images/founder/tangi-founder-editorial-crop.webp`,
    jobTitle:
      locale === "af"
        ? "Stigter van Oryx Instituut; Stigter en Direkteur van Tangison Technologies"
        : "Founder of Oryx Institute; Founder and Director of Tangison Technologies",
    worksFor: {
      "@id": `${SITE_ORIGIN}/#organization`,
    },
    sameAs: ["https://linkedin.com/in/tangi47", "https://tangison.com/company"],
  };
}

export function buildArticleSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline:
      locale === "af"
        ? "Corner Spa, Oryx se eerste bedrywige onderneming"
        : "Corner Spa, Oryx's first operating venture",
    description:
      locale === "af"
        ? "Argiefnota vir die voltooide Corner Spa-projek in Windhoek met die gedokumenteerde N$-behandelingslys terwyl Oryx sy werk daar staak."
        : "Archive study for the completed Corner Spa project in Windhoek with documented NAD treatment pricing as Oryx exits and discontinues work there.",
    image: `${SITE_ORIGIN}/images/stories/spa-minimal-linen-stone.webp`,
    datePublished: "2026-11-05T00:00:00Z",
    dateModified: "2026-12-17T00:00:00Z",
    author: {
      "@id": `${SITE_ORIGIN}/#organization`,
    },
    publisher: {
      "@id": `${SITE_ORIGIN}/#organization`,
    },
    mainEntityOfPage: `${SITE_ORIGIN}${
      locale === "af" ? "/af/blog/corner-spa" : "/blog/corner-spa"
    }`,
    inLanguage: locale === "af" ? "af-NA" : "en",
  };
}

function getWebPageType(basePath: string): string {
  if (basePath === "/about" || basePath === "/status" || basePath === "/thanks") {
    return "AboutPage";
  }
  if (basePath === "/contact" || basePath === "/apply") return "ContactPage";
  if (basePath === "/tangi") return "ProfilePage";
  if (basePath === "/faq") return "FAQPage";
  if (
    basePath === "/research" ||
    basePath === "/register" ||
    basePath === "/announcements" ||
    basePath === "/institutions" ||
    basePath === "/blog"
  ) {
    return "CollectionPage";
  }
  return "WebPage";
}

export function buildPageSchema(
  basePath: string,
  pageTitle: string,
  locale: Locale
) {
  const clean = basePath === "/" ? "/" : basePath.replace(/\/+$/, "");
  const pageUrl = `${SITE_ORIGIN}${buildCanonicalPath(clean, locale)}`;
  const meta = ROUTE_META[clean];
  const description = meta?.description[locale] ?? pageTitle;
  const inLanguage = locale === "af" ? "af-NA" : "en";
  const graph: Record<string, unknown>[] = [];

  const webPageNode: Record<string, unknown> = {
    "@type": getWebPageType(clean),
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: pageTitle,
    description,
    inLanguage,
    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    about: { "@id": `${SITE_ORIGIN}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url:
        clean === "/blog/corner-spa"
          ? `${SITE_ORIGIN}/images/stories/spa-minimal-linen-stone.webp`
          : clean === "/tangi"
          ? `${SITE_ORIGIN}/images/founder/tangi-founder-editorial-crop.webp`
          : `${SITE_ORIGIN}/brand/og-default.png`,
    },
  };

  if (clean === "/tangi") {
    webPageNode.mainEntity = { "@id": `${SITE_ORIGIN}/#founder` };
  }

  if (clean === "/contact") {
    webPageNode.mainEntity = { "@id": `${SITE_ORIGIN}/#organization` };
  }

  if (clean === "/ventures/corner-spa") {
    webPageNode.datePublished = "2026-11-05T00:00:00Z";
    webPageNode.dateModified = "2026-12-17T00:00:00Z";
  }

  graph.push(webPageNode);

  if (clean !== "/") {
    const crumb = buildBreadcrumbSchema(clean, pageTitle, locale);
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: crumb.itemListElement,
    });
  }

  if (clean === "/" || clean === "/practice") {
    graph.push({
      "@type": "ProfessionalService",
      "@id": `${pageUrl}#practice-services`,
      name:
        locale === "af"
          ? "Oryx Instituut Besigheidsadvies en Marknavorsing"
          : "Oryx Institute Business Counselling & Market R&D",
      url: `${SITE_ORIGIN}${buildCanonicalPath("/practice", locale)}`,
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
      areaServed: { "@type": "Country", name: "Namibia" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Windhoek",
        addressCountry: "NA",
      },
      telephone: OFFICE_CONTACT.phoneHref.replace(/^tel:/, ""),
      email: OFFICE_CONTACT.email,
      priceRange: "Quoted per written scope (NAD)",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: locale === "af" ? "Praktykdienste" : "Practice Desks",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: locale === "af" ? "Die Eienaar se Lessenaar" : "Owner's Desk",
              description:
                locale === "af"
                  ? "Een-tot-een besigheidsadvies vir Namibiese stigters en operateurs oor prysbepaling, aanstelling en bedryfsmodelle."
                  : "One-to-one business counselling for Namibian owners covering pricing, hiring, capital allocation and commercial structure.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: locale === "af" ? "Marknavorsing (Market R&D)" : "Market R&D",
              description:
                locale === "af"
                  ? "Primêre Namibiese marknavorsing en veldwerk voordat kapitaal verbind word."
                  : "Primary Namibian market research and empirical field analysis before capital is committed.",
            },
          },
        ],
      },
    });
  }

  if (clean === "/research") {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#notes`,
      name:
        locale === "af"
          ? "Oryx Navorsingsnotas 1 tot 4"
          : "Oryx Research Notes 1 to 4",
      numberOfItems: RESEARCH_NOTES.length,
      itemListElement: RESEARCH_NOTES.map((note, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "ScholarlyArticle",
          "@id": `${pageUrl}#${note.id}`,
          headline: `${note.number}: ${note.title}`,
          description: note.lede,
          datePublished: "2026-11-28T00:00:00Z",
          author: { "@id": `${SITE_ORIGIN}/#organization` },
          publisher: { "@id": `${SITE_ORIGIN}/#organization` },
          inLanguage: "en",
          citation: note.sources.map((s) =>
            s.url.startsWith("http") ? s.url : `${SITE_ORIGIN}${s.url}`
          ),
        },
      })),
    });
  }

  if (clean === "/faq") {
    const faqs = FAQ_ITEMS[locale];
    webPageNode.mainEntity = faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }));
  }

  if (clean === "/apply") {
    graph.push({
      "@type": "ContactPoint",
      "@id": `${pageUrl}#enquiry-desk`,
      contactType: "customer service",
      email: OFFICE_CONTACT.email,
      telephone: OFFICE_CONTACT.phoneHref.replace(/^tel:/, ""),
      areaServed: "NA",
      availableLanguage: ["English", "Afrikaans"],
      hoursAvailable: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
      ],
    });
    graph.push({
      "@type": "OfferCatalog",
      "@id": `${pageUrl}#enquiry-scope`,
      name: locale === "af" ? "Huidige werk en dienste" : "Current work and desks",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: locale === "af" ? "Die Eienaar se Lessenaars" : "Owner's Desk",
            provider: { "@id": `${SITE_ORIGIN}/#organization` },
            description:
              locale === "af"
                ? "Een-tot-een besigheidsadvies vir Namibiese eienaars oor begin, registrasie, aanstelling, prysbepaling, draai of afsluiting."
                : "One-on-one business counsel for Namibian owners deciding on starting, registering, hiring, pricing, pivoting or closing.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: locale === "af" ? "Marknavorsing en ontwikkeling" : "Market R&D",
            provider: { "@id": `${SITE_ORIGIN}/#organization` },
            description:
              locale === "af"
                ? "Uitvoerbaarheidstudies, markgroottebepaling, mededingernavorsing en roete-na-mark-werk gegrond op Namibiese velddata."
                : "Feasibility studies, market sizing, competitor analysis and route-to-market plans built on Namibian field data.",
          },
        },
      ],
    });
  }

  if (clean === "/contact") {
    graph.push({
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "Oryx Polytechnic Institute",
      url: pageUrl,
      email: OFFICE_CONTACT.email,
      telephone: OFFICE_CONTACT.phoneHref.replace(/^tel:/, ""),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "17:00",
        },
      ],
    });
  }

  if (clean === "/announcements") {
    const entries = ANNOUNCEMENTS_DATA[locale];
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#announcements-list`,
      name:
        locale === "af"
          ? "Amptelike Aankondigings"
          : "Official Announcements",
      numberOfItems: entries.length,
      itemListElement: entries.map((entry, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: entry.title,
        description: entry.summary,
        url: entry.href.startsWith("http") || entry.href.startsWith("mailto:")
          ? pageUrl
          : `${SITE_ORIGIN}${entry.href}`,
      })),
    });
  }

  if (clean === "/blog") {
    graph.push({
      "@type": "Blog",
      "@id": `${pageUrl}#blog`,
      name:
        locale === "af"
          ? "Oryx Instituut Praktyknotas"
          : "Oryx Institute Practice Notes",
      url: pageUrl,
      inLanguage,
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      blogPost: [
        {
          "@type": "BlogPosting",
          headline:
            locale === "af"
              ? "Corner Spa, Oryx se eerste bedrywige onderneming"
              : "Corner Spa, Oryx's first operating venture",
          url: `${SITE_ORIGIN}${buildCanonicalPath("/blog/corner-spa", locale)}`,
          datePublished: "2026-11-05T00:00:00Z",
          dateModified: "2026-12-17T00:00:00Z",
        },
      ],
    });
  }

  if (clean === "/blog/corner-spa") {
    const article = buildArticleSchema(locale);
    graph.push({
      "@type": "BlogPosting",
      "@id": `${pageUrl}#article`,
      headline: article.headline,
      description: article.description,
      image: article.image,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      author: article.author,
      publisher: article.publisher,
      mainEntityOfPage: article.mainEntityOfPage,
      inLanguage,
      about: {
        "@type": "OfferCatalog",
        name:
          locale === "af"
            ? "Gedokumenteerde Corner Spa Argiefspyskaart (Voltooi)"
            : "Documented Corner Spa Archive Menu (Completed Project)",
        itemListElement: CORNER_SPA_PRICES.map((item) => ({
          "@type": "Offer",
          availability: "https://schema.org/Discontinued",
          itemOffered: {
            "@type": "Service",
            name: item.treatment,
          },
          priceSpecification: {
            "@type": "PriceSpecification",
            price: Number(item.price.replace(/[^\d.]/g, "")) || 0,
            priceCurrency: "NAD",
          },
        })),
      },
    });
  }

  if (clean === "/tangi") {
    graph.push({
      "@type": "Person",
      "@id": `${SITE_ORIGIN}/#founder`,
      name: "Tangi Iigonda",
      url: pageUrl,
      image: `${SITE_ORIGIN}/images/founder/tangi-founder-editorial-crop.webp`,
      jobTitle:
        locale === "af"
          ? "Stigter van Oryx Instituut; Stigter en Direkteur van Tangison Technologies"
          : "Founder of Oryx Institute; Founder and Director of Tangison Technologies",
      worksFor: { "@id": `${SITE_ORIGIN}/#organization` },
      sameAs: [
        "https://linkedin.com/in/tangi47",
        "https://tangison.com/company",
      ],
    });
  }

  if (clean.startsWith("/institutions/")) {
    const slug = clean.slice("/institutions/".length);
    const match = INSTITUTIONS[locale].find((i) => i.slug === slug);
    if (match) {
      graph.push({
        "@type": "EducationalOrganization",
        "@id": `${pageUrl}#subject`,
        name: match.name,
        alternateName: match.code,
        description: match.summary,
        sameAs: match.officialUrl,
      });
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
