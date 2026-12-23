import type { Metadata } from "next";
import type { Locale } from "./router";

export const SITE_ORIGIN = "https://www.oryxinstitute.org";

export interface RouteMeta {
  title: { en: string; af: string };
  description: { en: string; af: string };
  type?: "website" | "article" | "profile";
}

export const DEFAULT_DESCRIPTION: Record<Locale, string> = {
  en: "Oryx Polytechnic Institute offers Owner's Desk business counsel, primary market research and independent ventures across Namibia at oryxinstitute.org.",
  af: "Oryx Polytechnic Institute bied een-tot-een besigheidsadvies, primêre marknavorsing en onafhanklike ondernemings in Namibië by oryxinstitute.org.",
};

export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: {
      en: "Oryx Institute | Research, Practice and Ventures in Namibia",
      af: "Oryx Instituut | Navorsing, Praktyk en Ondernemings",
    },
    description: {
      en: "Business counselling, primary market research and independent ventures from Oryx Institute. Scope an engagement or read our register at oryxinstitute.org.",
      af: "Besigheidsadvies, primêre marknavorsing en onafhanklike ondernemings deur Oryx Instituut. Doen vandag navraag by oryxinstitute.org.",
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
      en: "Explore Oryx Institute ventures in Windhoek, including the completed Corner Spa project and how Oryx tests real demand before scaling ventures.",
      af: "Verken Oryx Instituut se ondernemings in Windhoek, insluitend die voltooide Corner Spa-projek en hoe Oryx werklike vraag in die praktyk toets.",
    },
  },
  "/ventures/corner-spa": {
    title: {
      en: "Corner Spa Completed Venture Record | Oryx Institute",
      af: "Corner Spa Voltooide Projekrekord | Oryx Instituut",
    },
    description: {
      en: "Public completion record for Corner Spa in Windhoek, Oryx Institute's first operating venture as Oryx exits and discontinues work on the project.",
      af: "Openbare voltooiingsrekord vir Corner Spa in Windhoek, Oryx Instituut se eerste onderneming terwyl Oryx onttrek en sy werk daar staak.",
    },
  },
  "/corner-spa": {
    title: {
      en: "Corner Spa Archive Notice | Oryx Institute Windhoek",
      af: "Corner Spa Argiefkennisgewing | Oryx Instituut Windhoek",
    },
    description: {
      en: "Archive record for Corner Spa Windhoek. The Corner Spa project is now complete and Oryx Institute has discontinued its operational work there.",
      af: "Argiefrekord vir Corner Spa Windhoek. Die Corner Spa-projek is nou voltooi en Oryx Instituut het sy werk by die onderneming gestaak.",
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
      en: "Public acknowledgements to partners, technical collaborators and early supporters helping build Oryx Polytechnic Institute across Namibia.",
      af: "Openbare erkenning aan vennote, tegniese medewerkers en vroeë ondersteuners wat help om Oryx Polytechnic Institute in Namibië op te bou.",
    },
  },
  "/tangi": {
    title: {
      en: "Tangi Iigonda, Founder | Oryx Polytechnic Institute",
      af: "Tangi Iigonda, Stigter | Oryx Instituut",
    },
    description: {
      en: "Profile of Tangi Iigonda, founder of Oryx Polytechnic Institute and founder and director of Tangison Technologies. Published at oryxinstitute.org.",
      af: "Profiel van Tangi Iigonda, stigter van Oryx Polytechnic Institute en stigter en direkteur van Tangison Technologies by oryxinstitute.org.",
    },
    type: "profile",
  },
  "/status": {
    title: {
      en: "Institutional and NTA Registration Status | Oryx Institute",
      af: "Institusionele en NTA-registrasiestatus | Oryx Instituut",
    },
    description: {
      en: "Current legal, regulatory and NTA training-provider registration status of Oryx Polytechnic Institute in Namibia.",
      af: "Huidige wetlike, regulatoriese en NTA-opleidingsverskaffer-status van Oryx Polytechnic Institute in Namibië.",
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
      en: "Send a brief to Oryx Institute for Owner's Desk business counselling, Market R&D feasibility studies, venture work or press enquiries via oryxinstitute.org.",
      af: "Stuur 'n opdrag aan Oryx Instituut vir een-tot-een besigheidsadvies, marknavorsing, ondernemingswerk of persnavrae via oryxinstitute.org.",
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
      en: "How Oryx Institute hires researchers, advisors and operators. Review current role status or send a direct work sample to the office at oryxinstitute.org.",
      af: "Hoe Oryx Instituut navorsers, adviseurs en operateurs aanstel. Sien huidige status of stuur 'n werksvoorbeeld na die kantoor by oryxinstitute.org.",
    },
  },
  "/links": {
    title: {
      en: "Official Links and QR Directory | Oryx Institute",
      af: "Amptelike Skakels en QR-gids | Oryx Instituut",
    },
    description: {
      en: "Verified direct links to Oryx Institute practice enquiries, research notes, archived ventures, WhatsApp office line and social channels.",
      af: "Geverifieerde skakels na Oryx Instituut se adviesnavrae, navorsingsnotas, geargiveerde projekte, WhatsApp-lyn en sosiale kanale.",
    },
  },
  "/contact": {
    title: {
      en: "Contact Oryx Polytechnic Institute | oryxinstitute.org",
      af: "Kontak Oryx Polytechnic Institute | oryxinstitute.org",
    },
    description: {
      en: "Write to info@oryxinstitute.org or call +264 83 676 4338 to reach Oryx Polytechnic Institute directly for advisory, research and press briefs.",
      af: "Skryf aan info@oryxinstitute.org of skakel +264 83 676 4338 om Oryx Polytechnic Institute direk vir advies-, navorsings- en persnavrae te bereik.",
    },
  },
  "/faq": {
    title: {
      en: "Frequently Asked Questions | Oryx Polytechnic Institute",
      af: "Gereelde Vrae en Antwoorde | Oryx Instituut",
    },
    description: {
      en: "Direct answers on Oryx Institute's NTA registration timeline, Owner's Desk fees, Namibian market research, Corner Spa and official contact routes.",
      af: "Duidelike antwoorde oor Oryx Instituut se NTA-registrasietydlyn, adviesfooie, Namibiese marknavorsing, Corner Spa en amptelike kontakkanale.",
    },
  },
  "/announcements": {
    title: {
      en: "Announcements, Briefings and Speakers | Oryx Institute",
      af: "Aankondigings, Inligtingsessies en Sprekers | Oryx Instituut",
    },
    description: {
      en: "Official Oryx Institute announcements, speaker briefings and schedule updates covering practice launches and NTA preparation at oryxinstitute.org.",
      af: "Amptelike aankondigings, sprekersinligting en skeduleopdaterings oor Oryx Instituut se praktyk en NTA-voorbereiding by oryxinstitute.org.",
    },
  },
  "/blog": {
    title: {
      en: "Practice Notes and Venture Updates | Oryx Institute Blog",
      af: "Praktyknotas en Onderneming-opdaterings | Oryx Instituut",
    },
    description: {
      en: "Editorial notes from Oryx Institute on operating businesses in Namibia, service pricing tests and venture project updates at oryxinstitute.org.",
      af: "Redaksionele notas van Oryx Instituut oor bedrywige ondernemings in Namibië, prystoetse en diensopdaterings by oryxinstitute.org.",
    },
  },
  "/blog/corner-spa": {
    title: {
      en: "Corner Spa Archive Menu and NAD Pricing | Oryx Institute",
      af: "Corner Spa Argiefspyskaart en Pryse | Oryx Instituut",
    },
    description: {
      en: "Archive note recording the documented service menu and Namibian dollar pricing from Oryx Institute's completed Corner Spa project in Windhoek.",
      af: "Argiefnota met die gedokumenteerde behandelingslys en Namibiese dollarpryse van Oryx Instituut se voltooide Corner Spa-projek in Windhoek.",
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
      en: "Public terms of use, intellectual property notice and regulatory status disclosures for Oryx Polytechnic Institute.",
      af: "Openbare gebruiksvoorwaardes, intellektuele eiendomskennisgewing en regulatoriese statusbekendmakings vir Oryx Polytechnic Institute.",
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
            "marknavorsing Namibië",
            "NTA registrasie",
            "oryxinstitute.org",
          ]
        : [
            "Oryx Institute",
            "Oryx Polytechnic Institute",
            "business counselling Namibia",
            "Namibian market research",
            "oryxinstitute.org",
            "NTA training provider Namibia",
            "Namibia business advisor",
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
