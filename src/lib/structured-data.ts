import { getPost } from "@/lib/blog";
import { getCareerRole, careerRoleName } from "@/lib/careers";
import { getComparisonInstitution } from "@/lib/comparisons";
import { langPath, type Lang } from "@/lib/i18n";
import { schemaIds, site } from "@/lib/site";

type JsonLd = Record<string, unknown>;

export type Breadcrumb = {
  name: string;
  path: string;
};

const labels = {
  en: {
    about: "About",
    apply: "Enquire",
    blog: "Notes from the practice",
    brand: "Brand register",
    careers: "Careers",
    contact: "Contact",
    faq: "Questions and answers",
    institutions: "Namibian education routes",
    privacy: "Privacy notice",
    terms: "Terms of service",
    links: "Oryx links",
    practice: "Practice",
    register: "Public register",
    research: "Research and development",
    status: "Institutional status",
    tangi: "Tangi Iigonda",
    thanks: "A public thank-you",
    ventures: "Ventures",
    cornerSpa: "Corner Spa",
  },
  af: {
    about: "Oor Oryx",
    apply: "Doen navraag",
    blog: "Notas uit die praktyk",
    brand: "Handelsmerkregister",
    careers: "Loopbane",
    contact: "Kontak",
    faq: "Vrae en antwoorde",
    institutions: "Namibiese onderwysroetes",
    privacy: "Privaatheidskennisgewing",
    terms: "Diensvoorwaardes",
    links: "Oryx-skakels",
    practice: "Praktyk",
    register: "Openbare register",
    research: "Navorsing en ontwikkeling",
    status: "Institusionele status",
    tangi: "Tangi Iigonda",
    thanks: "’n Openbare dankie",
    ventures: "Ondernemings",
    cornerSpa: "Corner Spa",
  },
} as const;

function pageUrl(lang: Lang, path: string): string {
  return `${site.url}${langPath(lang, path)}`;
}

/**
 * One factual entity graph, rendered once in the shared site layout.
 * It intentionally avoids asserting a public address, campus, founder
 * or founding date.
 */
export function siteGraph(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": schemaIds.org,
        name: site.legalName,
        legalName: site.legalName,
        alternateName: [site.tradingName, site.wordmark.middle],
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Close Corporation registration number",
          value: site.registrationNumber,
        },
        url: site.url,
        description: site.description,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/brand/oryx-lockup.svg`,
          width: 646,
          height: 223,
        },
        email: site.email,
        telephone: site.phoneE164,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phoneE164,
            contactType: "customer service",
            email: site.email,
            availableLanguage: ["English", "Afrikaans"],
          },
        ],
        areaServed: { "@type": "Country", name: site.country },
        sameAs: [...site.socials.map((channel) => channel.href), site.googleReviewUrl],
      },
      {
        "@type": "WebSite",
        "@id": schemaIds.website,
        url: site.url,
        name: site.tradingName,
        alternateName: [site.legalName, "Oryx Instituut"],
        publisher: { "@id": schemaIds.org },
        inLanguage: ["en-NA", "af-NA"],
      },
    ],
  };
}

export function breadcrumbsFor(lang: Lang, path: string): Breadcrumb[] {
  const t = labels[lang];
  const normalized = path.replace(/^\/(?:(?:en|af)(?:\/|$))?/, "").replace(/\/$/, "");
  if (!normalized) return [];
  const segments = normalized.split("/");
  const items: Breadcrumb[] = [];
  const add = (name: string, href: string) => items.push({ name, path: href });

  switch (segments[0]) {
    case "about": add(t.about, "/about"); break;
    case "apply": add(t.apply, "/apply"); break;
    case "blog": {
      add(t.blog, "/blog");
      if (segments[1]) {
        const post = getPost(segments[1]);
        if (post) {
          add(lang === "af" ? post.titleAf : post.title, `/blog/${post.slug}`);
        }
      }
      break;
    }
    case "brand": add(t.brand, "/brand"); break;
    case "careers": {
      add(t.careers, "/careers");
      if (segments[1]) {
        const role = getCareerRole(segments[1]);
        if (role) {
          add(careerRoleName(role), `/careers/${role.slug}`);
        }
      }
      break;
    }
    case "contact": add(t.contact, "/contact"); break;
    case "faq": add(t.faq, "/faq"); break;
    case "institutions": {
      add(t.institutions, "/institutions");
      if (segments[1]) {
        const inst = getComparisonInstitution(segments[1]);
        if (inst) {
          add(inst.name, `/institutions/${inst.slug}`);
        }
      }
      break;
    }
    case "links": add(t.links, "/links"); break;
    case "practice": add(t.practice, "/practice"); break;
    case "register": add(t.register, "/register"); break;
    case "research": add(t.research, "/research"); break;
    case "status": add(t.status, "/status"); break;
    case "tangi": add(t.tangi, "/tangi"); break;
    case "thanks": add(t.thanks, "/thanks"); break;
    case "ventures": {
      add(t.ventures, "/ventures");
      if (segments[1] === "corner-spa") add(t.cornerSpa, "/ventures/corner-spa");
      break;
    }
    case "legal": {
      /* /legal itself is not an indexable route (404), so only emit the
         resolved legal document leaf under Home. */
      if (segments[1] === "privacy") add(t.privacy, "/legal/privacy");
      if (segments[1] === "terms") add(t.terms, "/legal/terms");
      break;
    }
    default:
      return [];
  }
  return items;
}

/** A BreadcrumbList is emitted on every nested indexable page. It uses
 * clean public URLs rather than the internal /en rewrite paths. */
export function breadcrumbGraph(lang: Lang, path: string): JsonLd | null {
  const breadcrumbs = breadcrumbsFor(lang, path);
  if (!breadcrumbs.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "af" ? "Tuis" : "Home",
        item: pageUrl(lang, "/"),
      },
      ...breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: crumb.name,
        item: pageUrl(lang, crumb.path),
      })),
    ],
  };
}
