/**
 * Locale core + the shared interface chrome.
 *
 * English keeps the clean URLs it launched with; Afrikaans lives at
 * /af/. This module computes paths, hreflang alternates and the chrome
 * strings both languages share. Content copy lives beside each page.
 */

export const LANGS = ["en", "af"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(x: string | undefined | null): x is Lang {
  return x === "en" || x === "af";
}

export function langFromParams(params: { lang?: string } | undefined | null): Lang {
  return isLang(params?.lang) ? params.lang : "en";
}

/** English stays unprefixed so every launched English URL remains stable. */
export function langPath(lang: Lang, path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return p === "" ? "/" : p;
  return `/af${p === "/" ? "" : p}`;
}

/** The same page in the other published language. */
export function swapLang(lang: Lang, path: string): string {
  return langPath(lang === "en" ? "af" : "en", path);
}

/** Canonical and reciprocal published-language alternates for one page. */
export function alternates(lang: Lang, path: string, origin: string) {
  const p = path === "/" ? "/" : `/${path.replace(/^\//, "")}`;
  return {
    canonical: `${origin}${langPath(lang, p)}`,
    languages: {
      en: `${origin}${langPath("en", p)}`,
      af: `${origin}${langPath("af", p)}`,
      "x-default": `${origin}${langPath("en", p)}`,
    },
  };
}

/** Shared interface language. */
export const chrome = {
  en: {
    skip: "Skip to content",
    home: "Oryx Institute, home",
    menu: "Menu",
    close: "Close",
    search: "Search",
    searchOpen: "Open search",
    searchPlaceholder: "Search the institute",
    searchEmpty: "Nothing in the index matches. Try a shorter word.",
    searchLabelPages: "Pages",
    searchLabelOffers: "Offers",
    searchLabelReading: "Reading",
    searchHint: "Enter opens · Esc closes",
    langToggle: "Afrikaans",
    langShort: "AF",
    langAria: "Afrikaans: read this page in Afrikaans",
    langEyebrow: "Language",
    langNote: "Every page, in both languages.",
    clockNote: "The office keeps Namibia time.",
    primaryNav: "Primary",
    footerNav: "Footer",
    siteMenu: "Site menu",
    navigation: {
      "/ventures": "Ventures",
      "/research": "Research",
      "/practice": "Practice",
      "/enquire": "Enquire",
    },
    footerPlace: "Oryx Institute · Windhoek, Namibia",
    footerStatus: "Oryx is working toward NTA registration. We do not offer accredited qualifications yet.",
    contactOffice: "Contact the office",
    madeBy: "Made by",
    rights: "All rights reserved.",
    dateToCome: "Undated",
    anchorNote: "date to be confirmed",
    researchNotesInEnglish: "Research notes are published in English.",
    readMore: "Read",
    backHome: "Back to the front page",
    toTop: "Back to top",
    notFoundTitle: "This page is not here.",
    notFoundBody:
      "The page may have moved or may never have been published. Return to the front page or contact the office.",
  },
  af: {
    skip: "Spring na inhoud",
    home: "Oryx Institute, tuisblad",
    menu: "Kieslys",
    close: "Sluit",
    search: "Soek",
    searchOpen: "Open soek",
    searchPlaceholder: "Deursoek die instituut",
    searchEmpty: "Niks in die indeks pas nie. Probeer 'n korter woord.",
    searchLabelPages: "Bladsye",
    searchLabelOffers: "Aanbiedinge",
    searchLabelReading: "Leesstof",
    searchHint: "Enter open · Esc sluit",
    langToggle: "Engels",
    langShort: "EN",
    langAria: "Engels: lees hierdie bladsy in Engels",
    langEyebrow: "Taal",
    langNote: "Elke bladsy, in albei tale.",
    clockNote: "Die kantoor hou Namibië-tyd.",
    primaryNav: "Primêr",
    footerNav: "Voetstuk",
    siteMenu: "Webwerf-kieslys",
    navigation: {
      "/ventures": "Ondernemings",
      "/research": "Navorsing",
      "/practice": "Praktyk",
      "/enquire": "Doen navraag",
    },
    footerPlace: "Oryx Institute · Windhoek, Namibië",
    footerStatus: "Oryx werk aan NTA-registrasie. Ons bied nog nie geakkrediteerde kwalifikasies aan nie.",
    contactOffice: "Kontak die kantoor",
    madeBy: "Gemaak deur",
    rights: "Alle regte voorbehou.",
    dateToCome: "Ongedateer",
    anchorNote: "datum moet bevestig word",
    researchNotesInEnglish: "Navorsingsnotas word in Engels gepubliseer.",
    readMore: "Lees",
    backHome: "Terug na die voorblad",
    toTop: "Terug na bo",
    notFoundTitle: "Hier is geen bladsy nie.",
    notFoundBody:
      "Die bladsy kon geskuif het of is nooit gepubliseer nie. Gaan terug na die voorblad of kontak die kantoor.",
  },
} as const;

export type Chrome = (typeof chrome)["en"];
