import type { Metadata } from "next";
import type { Locale } from "./router";

export interface RouteMeta {
  title: { en: string; af: string };
  description?: { en: string; af: string };
}

export const DEFAULT_DESCRIPTION: Record<Locale, string> = {
  en: "Oryx Polytechnic Institute offers Owner's Desk business counsel, Namibian market research and operating ventures in Windhoek while working toward NTA registration.",
  af: "Oryx Polytechnic Institute bied een-tot-een besigheidsadvies, Namibiese marknavorsing en bedrywige ondernemings in Windhoek terwyl dit aan NTA-registrasie werk.",
};

export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: {
      en: "Oryx Institute | Research, Practice and Ventures in Namibia",
      af: "Oryx Instituut | Navorsing, Praktyk en Ondernemings",
    },
  },
  "/research": {
    title: {
      en: "Namibian Market Research and Research Notes | Oryx Institute",
      af: "Namibiese Marknavorsing en Navorsingsnotas | Oryx Instituut",
    },
  },
  "/practice": {
    title: {
      en: "Business Counselling and Market Research | Oryx Institute",
      af: "Besigheidsadvies en Marknavorsing | Oryx Instituut",
    },
  },
  "/ventures": {
    title: {
      en: "Oryx Ventures and Corner Spa in Namibia | Oryx Institute",
      af: "Oryx Ondernemings en Corner Spa in Namibië | Oryx Instituut",
    },
  },
  "/ventures/corner-spa": {
    title: {
      en: "Corner Spa Venture in Windhoek | Oryx Institute",
      af: "Corner Spa-onderneming in Windhoek | Oryx Instituut",
    },
  },
  "/corner-spa": {
    title: {
      en: "Corner Spa, the first operating venture | Oryx Institute",
      af: "Corner Spa, die eerste bedrywige onderneming | Oryx Instituut",
    },
  },
  "/register": {
    title: {
      en: "The Public Register | Oryx Institute",
      af: "Die openbare register | Oryx Instituut",
    },
  },
  "/about": {
    title: {
      en: "About Oryx Institute, a New Namibian Polytechnic",
      af: "Oor Oryx Instituut, 'n Nuwe Namibiese Politegnikum",
    },
  },
  "/institutions": {
    title: {
      en: "Namibian education routes | Oryx Institute",
      af: "Namibiese onderwysroetes | Oryx Instituut",
    },
  },
  "/thanks": {
    title: {
      en: "A public thank-you | Oryx Institute",
      af: "'n Openbare dankie | Oryx Instituut",
    },
  },
  "/tangi": {
    title: {
      en: "Tangi Iigonda | Founder | Oryx Institute",
      af: "Tangi Iigonda | Stigter | Oryx Instituut",
    },
  },
  "/status": {
    title: {
      en: "Institutional Status | Oryx Institute",
      af: "Institusionele Status | Oryx Instituut",
    },
  },
  "/brand": {
    title: {
      en: "The Brand Register | Oryx Institute",
      af: "Die Handelsmerkregister | Oryx Instituut",
    },
  },
  "/apply": {
    title: {
      en: "Enquire About Oryx Practice and Research | Oryx Institute",
      af: "Doen Navraag oor Oryx Praktyk en Navorsing | Oryx Instituut",
    },
  },
  "/careers": {
    title: {
      en: "Careers at Oryx | Oryx Institute",
      af: "Loopbane by Oryx | Oryx Instituut",
    },
  },
  "/links": {
    title: {
      en: "Oryx Links | Oryx Institute",
      af: "Oryx Skakels | Oryx Instituut",
    },
  },
  "/contact": {
    title: {
      en: "Contact and Links | Oryx Institute",
      af: "Kontak en Skakels | Oryx Instituut",
    },
  },
  "/faq": {
    title: {
      en: "Questions and Answers | Oryx Institute",
      af: "Vrae en antwoorde | Oryx Instituut",
    },
  },
  "/announcements": {
    title: {
      en: "Announcements and Speakers | Oryx Institute",
      af: "Aankondigings en Sprekers | Oryx Instituut",
    },
  },
  "/blog": {
    title: {
      en: "Oryx Practice Notes and Venture Updates | Oryx Institute",
      af: "Oryx-praktyknotas en Opdaterings | Oryx Instituut",
    },
  },
  "/blog/corner-spa": {
    title: {
      en: "Corner Spa, Oryx's first operating venture | Oryx Institute",
      af: "Corner Spa, Oryx se eerste bedrywige onderneming | Oryx Instituut",
    },
  },
  "/legal/privacy": {
    title: {
      en: "Privacy Policy | Oryx Institute",
      af: "Privaatheidsbeleid | Oryx Instituut",
    },
  },
  "/legal/terms": {
    title: {
      en: "Terms of Service | Oryx Institute",
      af: "Diensvoorwaardes | Oryx Instituut",
    },
  },
};

export function buildRouteMetadata(basePath: string, locale: Locale): Metadata {
  const entry = ROUTE_META[basePath];
  const title = entry
    ? entry.title[locale]
    : locale === "af"
    ? "Oryx Instituut"
    : "Oryx Institute";
  const description = entry?.description?.[locale] ?? DEFAULT_DESCRIPTION[locale];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}
