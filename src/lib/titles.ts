import type { Metadata } from "next";
import type { Locale } from "./router";

export const SITE_ORIGIN = "https://www.oryxinstitute.org";

export interface RouteMeta {
  title: { en: string; af: string };
  description: { en: string; af: string };
  type?: "website" | "article" | "profile";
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
    description: {
      en: "Namibian business counselling, primary market research and live Windhoek ventures from Oryx Institute. Scope an engagement or read our public register today.",
      af: "Namibiese besigheidsadvies, primêre marknavorsing en bedrywige Windhoek-ondernemings deur Oryx Instituut. Doen vandag navraag oor omvang en fooie.",
    },
  },
  "/research": {
    title: {
      en: "Namibian Market Research and Field Notes | Oryx Institute",
      af: "Namibiese Marknavorsing en Veldnotas | Oryx Instituut",
    },
    description: {
      en: "Read Oryx Research Notes 1 to 4 on Namibian labour, levies and paying buyer demand. Commission primary market research before committing capital.",
      af: "Lees Oryx Navorsingsnotas 1 tot 4 oor Namibiese arbeid, heffings en koopvraag. Laat primêre marknavorsing doen voordat jy kapitaal verbind.",
    },
  },
  "/practice": {
    title: {
      en: "Business Counselling and Market Research | Oryx Institute",
      af: "Besigheidsadvies en Marknavorsing | Oryx Instituut",
    },
    description: {
      en: "Book Owner's Desk advisory sessions or Market R&D feasibility studies in Namibia. Written decisions on setup, hiring, pricing and route to market.",
      af: "Bespreek Die Eienaar se Lessenaars of Marknavorsing in Namibië. Skriftelike besluite oor stigting, aanstelling, prysbepaling en markroetes.",
    },
  },
  "/ventures": {
    title: {
      en: "Oryx Ventures and Corner Spa Windhoek | Oryx Institute",
      af: "Oryx Ondernemings en Corner Spa Windhoek | Oryx Instituut",
    },
    description: {
      en: "Explore how Oryx operates Corner Spa in Windhoek with Mendozer Investments to test pricing, staffing and service standards under paying demand.",
      af: "Verken hoe Oryx Corner Spa in Windhoek saam met Mendozer Investments bedryf om pryse, personeel en diensgehalte onder werklike vraag te toets.",
    },
  },
  "/ventures/corner-spa": {
    title: {
      en: "Corner Spa Operating Venture in Windhoek | Oryx Institute",
      af: "Corner Spa-onderneming in Windhoek | Oryx Instituut",
    },
    description: {
      en: "Inside Corner Spa, the Windhoek wellness business operated by Oryx Institute and Mendozer Investments with transparent NAD pricing and direct booking.",
      af: "Binne Corner Spa, die Windhoek-welstandsonderneming wat deur Oryx Instituut en Mendozer Investments bedryf word met duidelike N$-pryse.",
    },
  },
  "/corner-spa": {
    title: {
      en: "Corner Spa Live View | Oryx Institute Windhoek",
      af: "Corner Spa Regstreekse Aansig | Oryx Instituut Windhoek",
    },
    description: {
      en: "View the live Corner Spa Windhoek site, treatment menu and NAD pricing directly within Oryx Institute's first operating venture showcase.",
      af: "Bekyk die regstreekse Corner Spa Windhoek-webwerf, behandelingslys en N$-pryse binne Oryx Instituut se eerste bedrywige onderneming.",
    },
  },
  "/register": {
    title: {
      en: "The Public Register | Milestones and Dates | Oryx Institute",
      af: "Die Openbare Register | Mylpale en Datums | Oryx Instituut",
    },
    description: {
      en: "Read every dated institutional entry, legal filing, partnership update and NTA registration status note published on Oryx Institute's public register.",
      af: "Lees elke gedateerde institusionele inskrywing, regsregistrasie, vennootskapsopdatering en NTA-statusnota op Oryx Instituut se openbare register.",
    },
  },
  "/about": {
    title: {
      en: "About Oryx Institute, a New Namibian Polytechnic",
      af: "Oor Oryx Instituut, 'n Nuwe Namibiese Politegnikum",
    },
    description: {
      en: "Learn how Oryx Polytechnic Institute pairs research, business practice and operating ventures across Namibia before formal campus opening and NTA registration.",
      af: "Leer hoe Oryx Polytechnic Institute navorsing, besigheidspraktyk en bedrywige ondernemings regoor Namibië saamvoeg voor kampusopening.",
    },
  },
  "/institutions": {
    title: {
      en: "Namibian Education Institutions Reference | Oryx Institute",
      af: "Namibiese Onderwysinstellings Verwysing | Oryx Instituut",
    },
    description: {
      en: "Source-led public references for UNAM, NUST, IUM, NIMT and Namibia Business School alongside Oryx Institute's distinct non-accredited status.",
      af: "Brongebaseerde openbare verwysings vir UNAM, NUST, IUM, NIMT en Namibia Business School saam met Oryx Instituut se afsonderlike status.",
    },
  },
  "/thanks": {
    title: {
      en: "Public Acknowledgements | Oryx Polytechnic Institute",
      af: "Openbare Dankbetuigings | Oryx Instituut",
    },
    description: {
      en: "Public acknowledgements to partners, technical collaborators and early supporters helping build Oryx Polytechnic Institute in Windhoek, Namibia.",
      af: "Openbare erkenning aan vennote, tegniese medewerkers en vroeë ondersteuners wat help om Oryx Polytechnic Institute in Windhoek op te bou.",
    },
  },
  "/tangi": {
    title: {
      en: "Tangi Iigonda, Founder | Oryx Polytechnic Institute",
      af: "Tangi Iigonda, Stigter | Oryx Instituut",
    },
    description: {
      en: "Profile of Tangi Iigonda, founder of Oryx Polytechnic Institute and founder and director of Tangison Technologies in Windhoek, Namibia.",
      af: "Profiel van Tangi Iigonda, stigter van Oryx Polytechnic Institute en stigter en direkteur van Tangison Technologies in Windhoek, Namibië.",
    },
    type: "profile",
  },
  "/status": {
    title: {
      en: "Institutional and NTA Registration Status | Oryx Institute",
      af: "Institusionele en NTA-registrasiestatus | Oryx Instituut",
    },
    description: {
      en: "Current legal, regulatory and NTA training-provider registration status of Oryx Polytechnic Institute CC/2026/12517 in Namibia.",
      af: "Huidige wetlike, regulatoriese en NTA-opleidingsverskaffer-status van Oryx Polytechnic Institute CC/2026/12517 in Namibië.",
    },
  },
  "/brand": {
    title: {
      en: "Brand Register, Logos and Letterhead | Oryx Institute",
      af: "Handelsmerkregister, Logo's en Briefhoof | Oryx Instituut",
    },
    description: {
      en: "Download official Oryx Institute SVG wordmarks, maroon shields, letterhead templates, PNG packs and copyable brand CSS tokens and colour values.",
      af: "Laai amptelike Oryx Instituut SVG-woordmerke, maroen skilde, briefhoofsjablone, PNG-pakkette en kopieerbare handelsmerkkleure af.",
    },
  },
  "/apply": {
    title: {
      en: "Enquire About Practice and Research Scope | Oryx Institute",
      af: "Doen Navraag oor Praktyk en Navorsing | Oryx Instituut",
    },
    description: {
      en: "Send a brief to Oryx Institute in Windhoek for Owner's Desk business counselling, Market R&D feasibility studies, venture work or institutional press.",
      af: "Stuur 'n opdrag aan Oryx Instituut in Windhoek vir een-tot-een besigheidsadvies, marknavorsing, ondernemingswerk of persnavrae.",
    },
  },
  "/portal": {
    title: {
      en: "Student Portal (Coming Soon) | Oryx Polytechnic Institute",
      af: "Studenteportaal (Binnekort) | Oryx Instituut",
    },
    description: {
      en: "The Oryx Institute Student Portal is currently in build. Review planned study records, cohort timetables and verified documents ahead of cohort launch.",
      af: "Die Oryx Instituut Studenteportaal is tans in ontwikkeling. Bekyk beplande studiereekse, roosters en dokumente voor kohort-opening.",
    },
  },
  "/careers": {
    title: {
      en: "Careers and Research Roles | Oryx Polytechnic Institute",
      af: "Loopbane en Navorsingsposte | Oryx Instituut",
    },
    description: {
      en: "How Oryx Institute hires researchers, advisors and operators in Windhoek. Review current role status or send a direct work sample to the office.",
      af: "Hoe Oryx Instituut navorsers, adviseurs en operateurs in Windhoek aanstel. Sien huidige status of stuur 'n werksvoorbeeld na die kantoor.",
    },
  },
  "/links": {
    title: {
      en: "Official Links and QR Directory | Oryx Institute",
      af: "Amptelike Skakels en QR-gids | Oryx Instituut",
    },
    description: {
      en: "Verified direct links to Oryx Institute practice enquiries, research notes, Corner Spa Windhoek, WhatsApp office line and social channels.",
      af: "Geverifieerde skakels na Oryx Instituut se adviesnavrae, navorsingsnotas, Corner Spa Windhoek, WhatsApp-lyn en sosiale kanale.",
    },
  },
  "/contact": {
    title: {
      en: "Contact the Windhoek Office | Oryx Polytechnic Institute",
      af: "Kontak die Windhoek-kantoor | Oryx Instituut",
    },
    description: {
      en: "Write to info@oryxinstitute.org or call +264 83 676 4338 to reach the Oryx Polytechnic Institute office in Windhoek for advisory and press briefs.",
      af: "Skryf aan info@oryxinstitute.org of skakel +264 83 676 4338 om Oryx Polytechnic Institute se kantoor in Windhoek direk te bereik.",
    },
  },
  "/faq": {
    title: {
      en: "Frequently Asked Questions | Oryx Polytechnic Institute",
      af: "Gereelde Vrae en Antwoorde | Oryx Instituut",
    },
    description: {
      en: "Clear answers on Oryx Institute's NTA registration timeline, Owner's Desk fees, Namibian market research, Corner Spa and legal identity CC/2026/12517.",
      af: "Duidelike antwoorde oor Oryx Instituut se NTA-registrasietydlyn, adviesfooie, Namibiese marknavorsing, Corner Spa en CC/2026/12517.",
    },
  },
  "/announcements": {
    title: {
      en: "Announcements, Briefings and Speakers | Oryx Institute",
      af: "Aankondigings, Inligtingsessies en Sprekers | Oryx Instituut",
    },
    description: {
      en: "Official Oryx Institute announcements, speaker briefings and Windhoek schedule updates covering practice launches and NTA preparation.",
      af: "Amptelike aankondigings, sprekersinligting en Windhoek-skeduleopdaterings oor Oryx Instituut se praktyk en NTA-voorbereiding.",
    },
  },
  "/blog": {
    title: {
      en: "Practice Notes and Venture Updates | Oryx Institute Blog",
      af: "Praktyknotas en Onderneming-opdaterings | Oryx Instituut",
    },
    description: {
      en: "Editorial notes from Oryx Institute on operating businesses in Windhoek, service pricing tests and live Namibian venture updates.",
      af: "Redaksionele notas van Oryx Instituut oor bedrywige ondernemings in Windhoek, prystoetse en Namibiese diensopdaterings.",
    },
  },
  "/blog/corner-spa": {
    title: {
      en: "Corner Spa Menu, NAD Pricing and Booking | Oryx Institute",
      af: "Corner Spa Spyskaart, Pryse en Bespreking | Oryx Instituut",
    },
    description: {
      en: "Published treatment menu, Namibian dollar prices and WhatsApp booking details for Corner Spa in Windhoek, operated with Mendozer Investments.",
      af: "Gepubliseerde behandelingslys, Namibiese dollarpryse en WhatsApp-besprekingsinligting vir Corner Spa in Windhoek saam met Mendozer Investments.",
    },
    type: "article",
  },
  "/legal/privacy": {
    title: {
      en: "Privacy Policy | Oryx Polytechnic Institute Namibia",
      af: "Privaatheidsbeleid | Oryx Instituut Namibië",
    },
    description: {
      en: "How Oryx Polytechnic Institute handles client briefs, enquiry emails, website analytics and correspondence records under Namibian standards.",
      af: "Hoe Oryx Polytechnic Institute kliëntopdragte, navraag-e-posse en korrespondensierekords volgens Namibiese standaarde hanteer.",
    },
  },
  "/legal/terms": {
    title: {
      en: "Terms of Use | Oryx Polytechnic Institute Namibia",
      af: "Diensvoorwaardes | Oryx Instituut Namibië",
    },
    description: {
      en: "Public terms of use, intellectual property notice and regulatory status disclosures for Oryx Polytechnic Institute CC/2026/12517.",
      af: "Openbare gebruiksvoorwaardes, intellektuele eiendomskennisgewing en regulatoriese statusbekendmakings vir Oryx Polytechnic Institute CC/2026/12517.",
    },
  },
  "/legal/cookies": {
    title: {
      en: "Cookie Policy | Oryx Polytechnic Institute Namibia",
      af: "Koekiebeleid | Oryx Instituut Namibië",
    },
    description: {
      en: "How Oryx Polytechnic Institute uses essential browser storage for theme and consent choices without third-party advertising trackers.",
      af: "Hoe Oryx Polytechnic Institute noodsaaklike blaaierberging vir tema en toestemming gebruik sonder derdeparty-advertensiekoekies.",
    },
  },
  "/legal/refund-policy": {
    title: {
      en: "Refund and Cancellation Policy | Oryx Institute",
      af: "Terugbetalings- en Kansellasiebeleid | Oryx Instituut",
    },
    description: {
      en: "Clear cancellation windows, scoped engagement terms, Corner Spa booking policies and refund timelines for Oryx Polytechnic Institute Namibia.",
      af: "Duidelike kansellasievensters, afgebakende opdragvoorwaardes, Corner Spa-beleide en terugbetalingstydlyne vir Oryx Polytechnic Institute.",
    },
  },
  "/legal/accessibility": {
    title: {
      en: "Accessibility Statement | Oryx Polytechnic Institute",
      af: "Toeganklikheidsverklaring | Oryx Instituut Namibië",
    },
    description: {
      en: "WCAG 2.2 AA accessibility commitment, assistive technology measures, and barrier reporting channels for Oryx Polytechnic Institute in Namibia.",
      af: "WCAG 2.2 AA-toeganklikheidsverbintenis, sleutelbordnavigasie en kontakkanale vir terugvoer by Oryx Polytechnic Institute in Namibië.",
    },
  },
};

export function buildCanonicalPath(basePath: string, locale: Locale): string {
  const clean = basePath === "/" ? "" : basePath.replace(/\/+$/, "");
  if (locale === "af") {
    return clean ? `/af${clean}` : "/af";
  }
  return clean || "/";
}

export function buildLocaleUrls(basePath: string) {
  const enPath = buildCanonicalPath(basePath, "en");
  const afPath = buildCanonicalPath(basePath, "af");
  return {
    en: `${SITE_ORIGIN}${enPath}`,
    af: `${SITE_ORIGIN}${afPath}`,
    xDefault: `${SITE_ORIGIN}${enPath}`,
  };
}

export function buildRouteMetadata(
  basePath: string,
  locale: Locale,
  override?: {
    title?: string;
    description?: string;
    type?: "website" | "article" | "profile";
    noIndex?: boolean;
  }
): Metadata {
  const entry = ROUTE_META[basePath];
  const title =
    override?.title ??
    (entry
      ? entry.title[locale]
      : locale === "af"
      ? "Oryx Instituut"
      : "Oryx Institute");
  const rawDescription =
    override?.description ?? entry?.description[locale] ?? DEFAULT_DESCRIPTION[locale];
  const minSuffix =
    locale === "af"
      ? " Amptelike Namibiese institusionele verwysing deur Oryx Instituut."
      : " Official Namibian public reference indexed by Oryx Institute.";
  let description = rawDescription;
  if (description.length < 110) {
    description = `${description}${minSuffix}`;
  }
  if (description.length > 158) {
    const cut = description.slice(0, 155);
    const spaceIdx = cut.lastIndexOf(" ");
    description = `${(spaceIdx > 100 ? cut.slice(0, spaceIdx) : cut).replace(/[.,;:\s]+$/, "")}.`;
  }
  const type = override?.type ?? entry?.type ?? "website";
  const urls = buildLocaleUrls(basePath);
  const canonicalUrl = locale === "af" ? urls.af : urls.en;

  return {
    title,
    description,
    ...(override?.noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    keywords:
      locale === "af"
        ? [
            "Oryx Instituut",
            "Oryx Polytechnic Institute",
            "besigheidsadvies Namibië",
            "marknavorsing Windhoek",
            "NTA registrasie",
            "Corner Spa Windhoek",
          ]
        : [
            "Oryx Institute",
            "Oryx Polytechnic Institute",
            "business counselling Namibia",
            "Namibian market research",
            "Windhoek business advisor",
            "NTA training provider Namibia",
            "Corner Spa Windhoek",
          ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: urls.en,
        af: urls.af,
        "x-default": urls.xDefault,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Oryx Institute",
      locale: locale === "af" ? "af_NA" : "en_NA",
      alternateLocale: locale === "af" ? ["en_NA"] : ["af_NA"],
      type,
      images: [
        {
          url: "/brand/og-default.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/brand/og-default.png"],
    },
  };
}
