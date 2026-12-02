/**
 * Oryx Institute public facts and shared navigation.
 *
 * Keep this file to the current, approved story. A statement that is not
 * listed here is not a public claim.
 */

export const voice = {
  register: "Plain, short and confident.",
  rules: [
    "Say what is real now.",
    "Do not promise dates, fees, places or outcomes that are not confirmed.",
    "Use Oryx Institute as the name.",
  ],
} as const;

export const site = {
  legalName: "Oryx Institute",
  tradingName: "Oryx Institute",
  shortName: "Oryx Institute",
  wordmark: {
    top: "ORYX",
    middle: "理工",
    middleMeaning: "science and engineering",
    bottom: "INSTITUTE",
  },
  headline: "Oryx Institute. Learn in a real business, not just about one.",
  heroSub:
    "Venture-first training for learners who want a national qualification and the ability to work for themselves.",
  description:
    "Oryx Institute uses ventures, research and practice camps to teach business in Namibia.",
  country: "Namibia",
  areaServed: "Namibia",
  email: "info@oryxinstitute.org",
  phoneDisplay: "083\u00A0676\u00A04338",
  phoneInternational: "+264\u00A083\u00A0676\u00A04338",
  phoneE164: "+264836764338",
  phoneHref: "tel:+264836764338",
  whatsappHref: "https://wa.me/264836764338",
  url: "https://www.oryxinstitute.org",
  webAddress: "oryxinstitute.org",
  copyright: "© 2026 Oryx Institute.",
  /** Kept only for legacy source files that are redirected before render. */
  legalLine: "Oryx Institute",
  registrationNumber: "[NOT CONFIRMED YET]",
  statusAsOf: "2026-11-13",
  plannedCentre: "[NOT CONFIRMED YET]",
  plannedCampus: "Tourism-first school under construction in Oshana.",
  plannedCampusDirectoryPhone: "[NOT CONFIRMED YET]",
  plannedCampusDirectoryUrl: "#",
  plannedCampusMapUrl: "#",
  ntaRegistrationUrl: "https://www.nta.com.na/registration-tp/",
  nqaAccreditationUrl: "https://namqa.org/",
  tangisonUrl: "#",
  googleReviewUrl: "#",
  socials: [] as { label: string; href: string }[],
  colors: {
    ink: "#181713",
    maroon: "#71111F",
    cream: "#F4EEE4",
    ivory: "#FFF8EE",
    white: "#FFFFFF",
    terracotta: "#B5533A",
    sand: "#D8C6A8",
  },
} as const;

export const schemaIds = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
} as const;

export const status = {
  stage: "Current status",
  accreditation:
    "Oryx is working toward NTA registration. We do not offer accredited qualifications yet.",
  liveNow: [],
  inDevelopment: [],
  partnerships: "Corner Spa operates with Mendozer Investments.",
} as const;

/** Owner's Desk lives inside Practice; it is not a separate sales surface. */
export const offers = [
  {
    id: "owners-desk",
    name: "Owner's Desk",
    tag: "Practice",
    line: "Bring one business decision to a practice camp.",
    cta: { label: "Enquire", href: "/enquire" },
    body: "Bring a decision. Work through it. Leave with the next step.",
  },
] as const;

/** The only ventures public now. */
export const ventures = {
  lead: "Ventures are where you learn.",
  body: "Oryx Institute runs real businesses as classrooms.",
  cornerSpa: {
    name: "Corner Spa",
    status: "Operating now · Windhoek · with Mendozer Investments",
    line: "Four massages. Two nail treatments. Six waxing services.",
    body:
      "Corner Spa is operating now in Windhoek with Mendozer Investments. Bookings are on WhatsApp. Prices are live at spa.mendozer.com.",
  },
  tourismSchool: {
    name: "Tourism-first school",
    status: "Under construction · Oshana",
    line: "Future areas: hospitality, tour guiding, safety and administration.",
  },
  futureLine: "No other venture is announced.",
} as const;

/** Research notes remain live off-menu while their source material is reviewed. */
export const register = [] as const;

export const disciplines = [] as const;
export const approvedLines = [] as const;
export const partners = [
  { id: "mendozer", name: "Mendozer Investments", note: "Corner Spa operates with Mendozer Investments." },
] as const;

export const navLinks = [
  { href: "/ventures", label: "Ventures" },
  { href: "/research", label: "Research" },
  { href: "/practice", label: "Practice" },
  { href: "/enquire", label: "Enquire" },
] as const;

export const footerNav = navLinks;

export const faqs = [
  {
    q: "What is Oryx Institute?",
    a: "Oryx Institute is venture-first training. In the model, learners will study national courses inside ventures with real customers, real prices and real problems when courses open."
  },
  {
    q: "What does Oryx Institute teach from?",
    a: "Research on how Namibian businesses price, hire, cooperate and survive goes into the lessons.",
  },
  {
    q: "What is Corner Spa?",
    a: "Corner Spa is an operating venture in Windhoek with Mendozer Investments. It has four massages, two nail treatments and six waxing services. Bookings are on WhatsApp and prices are at spa.mendozer.com.",
  },
  {
    q: "What is the tourism-first school?",
    a: "It is under construction in Oshana. Hospitality, tour guiding, safety and administration are future areas only.",
  },
  {
    q: "How do I enquire?",
    a: "Email the Oryx office or send a WhatsApp message.",
  },
] as const;

/** Legacy link-hub imports compile while /links redirects to Enquire. */
export const linkHub = {
  direct: [
    { id: "whatsapp", href: site.whatsappHref, external: true },
    { id: "email", href: `mailto:${site.email}` },
  ],
  enquiries: [{ id: "enquire", href: "/enquire" }],
  reading: [{ id: "research", href: "/research" }],
  institute: [{ id: "ventures", href: "/ventures" }, { id: "practice", href: "/practice" }],
  utility: [] as { id: string; href: string }[],
} as const;
