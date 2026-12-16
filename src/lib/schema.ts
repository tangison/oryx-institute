import type { FaqItem } from "../data/site";
import { OFFICE_CONTACT, SOCIAL_CHANNELS } from "../data/site";
import type { Locale } from "./router";
import { SITE_ORIGIN } from "./titles";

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
        image: `${SITE_ORIGIN}/brand/og-default.png`,
        email: OFFICE_CONTACT.email,
        telephone: OFFICE_CONTACT.phoneHref.replace(/^tel:/, ""),
        description:
          "Namibian polytechnic in preparation running business counselling, primary market research and operating ventures in Windhoek.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Windhoek",
          addressCountry: "NA",
        },
        areaServed: {
          "@type": "Country",
          name: "Namibia",
        },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        url: SITE_ORIGIN,
        name: "Oryx Institute",
        inLanguage: ["en", "af-NA"],
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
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
    "@type": "Article",
    headline:
      locale === "af"
        ? "Corner Spa, Oryx se eerste bedrywige onderneming"
        : "Corner Spa, Oryx's first operating venture",
    description:
      locale === "af"
        ? "Welstanddienste in Windhoek saam met Mendozer Investments, met duidelike N$-pryse."
        : "Wellness services in Windhoek with Mendozer Investments, transparent NAD pricing and direct booking.",
    image: `${SITE_ORIGIN}/images/stories/spa-minimal-linen-stone.webp`,
    datePublished: "2026-11-05",
    dateModified: "2026-11-05",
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
