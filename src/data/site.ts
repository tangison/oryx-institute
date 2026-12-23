import type { Locale } from "../lib/router";
import type { SearchEntry } from "../lib/search";

export interface NavItem {
  label: string;
  path: string;
}

export interface RegisterEntry {
  date: string;
  text: string;
}

export interface ResearchSource {
  label: string;
  url: string;
}

export interface ResearchNote {
  id: string;
  number: string;
  year: string;
  title: string;
  lede: string;
  paragraphs: string[];
  sources: ResearchSource[];
}

export interface InstitutionItem {
  slug: string;
  code: string;
  name: string;
  summary: string;
  officialUrl: string;
  officialLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export interface SocialChannel {
  label: string;
  href: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  { label: "Instagram", href: "https://www.instagram.com/oryx_institute" },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@oryx.institute",
  },
  { label: "Facebook", href: "https://www.facebook.com/oryxinstitute" },
  { label: "YouTube", href: "https://youtube.com/@oryx_institute" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/oryx-polytechnic-institute/",
  },
  { label: "X", href: "https://x.com/oryx_institute" },
  {
    label: "Threads",
    href: "https://www.threads.com/@oryx_institute",
  },
  { label: "Pinterest", href: "https://www.pinterest.com/oryx_institute/" },
];

export const OFFICE_CONTACT = {
  email: "info@oryxinstitute.org",
  phoneDisplay: "+264 83 676 4338",
  phoneHref: "tel:+264836764338",
  whatsappHref: "https://wa.me/264836764338",
  googleReviewHref: "https://g.page/r/CXRCcuVgxihnECE/review",
  legalIdentity: "Oryx Polytechnic Institute, also trading as Oryx Institute",
};

export const PRIMARY_NAV: Record<Locale, NavItem[]> = {
  en: [
    { label: "Research", path: "/research" },
    { label: "Practice", path: "/practice" },
    { label: "Ventures", path: "/ventures" },
    { label: "Announcements", path: "/announcements" },
    { label: "Status", path: "/status" },
    { label: "Enquire", path: "/apply" },
    { label: "Careers", path: "/careers" },
  ],
  af: [
    { label: "Navorsing", path: "/af/research" },
    { label: "Praktyk", path: "/af/practice" },
    { label: "Ondernemings", path: "/af/ventures" },
    { label: "Aankondigings", path: "/af/announcements" },
    { label: "Status", path: "/af/status" },
    { label: "Doen navraag", path: "/af/apply" },
    { label: "Loopbane", path: "/af/careers" },
  ],
};

export const SECONDARY_NAV: Record<Locale, NavItem[]> = {
  en: [
    { label: "Student portal", path: "/portal" },
    { label: "Corner Spa", path: "/corner-spa" },
    { label: "The Register", path: "/register" },
    { label: "About", path: "/about" },
    { label: "Institutions", path: "/institutions" },
    { label: "Thank you", path: "/thanks" },
    { label: "Tangi", path: "/tangi" },
    { label: "Brand", path: "/brand" },
    { label: "Links", path: "/links" },
    { label: "Contact", path: "/contact" },
    { label: "FAQ", path: "/faq" },
    { label: "Blog", path: "/blog" },
    { label: "Privacy", path: "/legal/privacy" },
    { label: "Terms", path: "/legal/terms" },
    { label: "Cookies", path: "/legal/cookies" },
    { label: "Refund policy", path: "/legal/refund-policy" },
    { label: "Accessibility", path: "/legal/accessibility" },
  ],
  af: [
    { label: "Studenteportaal", path: "/af/portal" },
    { label: "Corner Spa", path: "/af/corner-spa" },
    { label: "Die Register", path: "/af/register" },
    { label: "Oor ons", path: "/af/about" },
    { label: "Instellings", path: "/af/institutions" },
    { label: "Dankie", path: "/af/thanks" },
    { label: "Tangi", path: "/af/tangi" },
    { label: "Handelsmerk", path: "/af/brand" },
    { label: "Skakels", path: "/af/links" },
    { label: "Kontak", path: "/af/contact" },
    { label: "Vrae", path: "/af/faq" },
    { label: "Blog", path: "/af/blog" },
    { label: "Privaatheid", path: "/af/legal/privacy" },
    { label: "Voorwaardes", path: "/af/legal/terms" },
    { label: "Koekies", path: "/af/legal/cookies" },
    { label: "Terugbetalings", path: "/af/legal/refund-policy" },
    { label: "Toeganklikheid", path: "/af/legal/accessibility" },
  ],
};

export type AnnouncementCategory = "notice" | "speakers" | "practice";

export interface AnnouncementItem {
  id: string;
  date: string;
  category: AnnouncementCategory;
  title: string;
  summary: string;
  ctaLabel: string;
  href: string;
}

export const ANNOUNCEMENTS_DATA: Record<Locale, AnnouncementItem[]> = {
  en: [
    {
      id: "ann-corner-spa-exit",
      date: "17 Dec 2026",
      category: "practice",
      title: "Corner Spa project completed; Oryx exiting project",
      summary:
        "Oryx Polytechnic Institute records that the Corner Spa operating-venture project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there.",
      ctaLabel: "Read Corner Spa record",
      href: "/ventures/corner-spa",
    },
    {
      id: "ann-status-nov",
      date: "13 Nov 2026",
      category: "notice",
      title: "Public regulatory status clarified",
      summary:
        "Oryx Polytechnic Institute records publicly that it is working toward Namibia Training Authority training-provider registration and does not claim accreditation or NQF credits prior to formal confirmation.",
      ctaLabel: "Read institutional status",
      href: "/status",
    },
    {
      id: "ann-corner-spa",
      date: "5 Nov 2026",
      category: "practice",
      title: "Corner Spa venture archive note published",
      summary:
        "Service menu and Namibian dollar pricing study documented during Oryx's completed Corner Spa project in Windhoek.",
      ctaLabel: "Read Corner Spa archive note",
      href: "/blog/corner-spa",
    },
    {
      id: "ann-speakers-2026",
      date: "Open slot",
      category: "speakers",
      title: "Public speakers and colloquia roster",
      summary:
        "No public talks are scheduled while NTA registration work is underway. Confirmed speakers, topics and locations will be announced on this page prior to registration opening.",
      ctaLabel: "Propose a session",
      href: "mailto:info@oryxinstitute.org?subject=Speaker%20Proposal",
    },
    {
      id: "ann-identity-oct",
      date: "25 Oct 2026",
      category: "notice",
      title: "Legal identity and Brand Register published",
      summary:
        "Oryx published its legal identity as Oryx Polytechnic Institute, trading as Oryx Institute, alongside downloadable vector marks and official letterhead documentation.",
      ctaLabel: "Open Brand Register",
      href: "/brand",
    },
  ],
  af: [
    {
      id: "ann-corner-spa-exit",
      date: "17 Des. 2026",
      category: "practice",
      title: "Corner Spa-projek voltooi; Oryx onttrek uit die projek",
      summary:
        "Oryx Polytechnic Institute teken aan dat die Corner Spa-projek in Windhoek nou voltooi is. Oryx Instituut verlaat die projek en staak sy werk daar.",
      ctaLabel: "Lees Corner Spa-rekord",
      href: "/af/ventures/corner-spa",
    },
    {
      id: "ann-status-nov",
      date: "13 Nov. 2026",
      category: "notice",
      title: "Openbare regulatoriese status verduidelik",
      summary:
        "Oryx Polytechnic Institute teken openbaar aan dat dit aan registrasie by die Namibia Training Authority werk en geen akkreditasie of NQF-krediete voor formele bevestiging beweer nie.",
      ctaLabel: "Lees institusionele status",
      href: "/af/status",
    },
    {
      id: "ann-corner-spa",
      date: "5 Nov. 2026",
      category: "practice",
      title: "Corner Spa-argiefnota gepubliseer",
      summary:
        "Dienslys en pryse in Namibiese dollar wat tydens Oryx se voltooide Corner Spa-projek in Windhoek aangeteken is.",
      ctaLabel: "Lees Corner Spa-argiefnota",
      href: "/af/blog/corner-spa",
    },
    {
      id: "ann-speakers-2026",
      date: "Oop gleuf",
      category: "speakers",
      title: "Openbare sprekers en lesings",
      summary:
        "Geen openbare praatjies is geskeduleer terwyl NTA-registrasiewerk aan die gang is nie. Bevestigde sprekers, onderwerpe en lokale sal hier aangekondig word.",
      ctaLabel: "Stel 'n sessie voor",
      href: "mailto:info@oryxinstitute.org?subject=Speaker%20Proposal",
    },
    {
      id: "ann-identity-oct",
      date: "25 Okt. 2026",
      category: "notice",
      title: "Regsentiteit en Handelsmerkregister gepubliseer",
      summary:
        "Oryx het sy regsentiteit gepubliseer as Oryx Polytechnic Institute, saam met aflaaibare vektormerke en die amptelike briefhoofsjabloon.",
      ctaLabel: "Open Handelsmerkregister",
      href: "/af/brand",
    },
  ],
};

export interface FooterGroupLink {
  label: string;
  path: string;
  external?: boolean;
}

export interface FooterGroup {
  title: string;
  links: FooterGroupLink[];
}

export const FOOTER_GROUPS: Record<Locale, FooterGroup[]> = {
  en: [
    {
      title: "Work",
      links: [
        { label: "Research", path: "/research" },
        { label: "Practice", path: "/practice" },
        { label: "Ventures", path: "/ventures" },
        { label: "Corner Spa", path: "/corner-spa" },
      ],
    },
    {
      title: "Institute",
      links: [
        { label: "About", path: "/about" },
        { label: "Student portal", path: "/portal" },
        { label: "The Register", path: "/register" },
        { label: "Status", path: "/status" },
        { label: "Tangi", path: "/tangi" },
        { label: "Careers", path: "/careers" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Announcements", path: "/announcements" },
        { label: "Blog", path: "/blog" },
        { label: "Brand", path: "/brand" },
        { label: "FAQ", path: "/faq" },
        { label: "Institutions", path: "/institutions" },
        { label: "Thank you", path: "/thanks" },
      ],
    },
    {
      title: "Office",
      links: [
        { label: "Enquire", path: "/apply" },
        { label: "Contact", path: "/contact" },
        { label: "Links", path: "/links" },
        {
          label: "Google review",
          path: OFFICE_CONTACT.googleReviewHref,
          external: true,
        },
        {
          label: "WhatsApp",
          path: OFFICE_CONTACT.whatsappHref,
          external: true,
        },
      ],
    },
    {
      title: "Connect",
      links: SOCIAL_CHANNELS.map((ch) => ({
        label: ch.label,
        path: ch.href,
        external: true,
      })),
    },
  ],
  af: [
    {
      title: "Werk",
      links: [
        { label: "Navorsing", path: "/af/research" },
        { label: "Praktyk", path: "/af/practice" },
        { label: "Ondernemings", path: "/af/ventures" },
        { label: "Corner Spa", path: "/af/corner-spa" },
      ],
    },
    {
      title: "Instituut",
      links: [
        { label: "Oor ons", path: "/af/about" },
        { label: "Studenteportaal", path: "/af/portal" },
        { label: "Die Register", path: "/af/register" },
        { label: "Status", path: "/af/status" },
        { label: "Tangi", path: "/af/tangi" },
        { label: "Loopbane", path: "/af/careers" },
      ],
    },
    {
      title: "Hulpbronne",
      links: [
        { label: "Aankondigings", path: "/af/announcements" },
        { label: "Blog", path: "/af/blog" },
        { label: "Handelsmerk", path: "/af/brand" },
        { label: "Vrae", path: "/af/faq" },
        { label: "Instellings", path: "/af/institutions" },
        { label: "Dankie", path: "/af/thanks" },
      ],
    },
    {
      title: "Kantoor",
      links: [
        { label: "Doen navraag", path: "/af/apply" },
        { label: "Kontak", path: "/af/contact" },
        { label: "Skakels", path: "/af/links" },
        {
          label: "Google-resensie",
          path: OFFICE_CONTACT.googleReviewHref,
          external: true,
        },
        {
          label: "WhatsApp",
          path: OFFICE_CONTACT.whatsappHref,
          external: true,
        },
      ],
    },
    {
      title: "Sosiaal",
      links: SOCIAL_CHANNELS.map((ch) => ({
        label: ch.label,
        path: ch.href,
        external: true,
      })),
    },
  ],
};

export const REGISTER_ENTRIES: Record<Locale, RegisterEntry[]> = {
  en: [
    {
      date: "17 Dec 2026",
      text: "The Corner Spa project is now complete. Oryx Institute is exiting the project and discontinuing its work there.",
    },
    {
      date: "13 Nov 2026",
      text: "Oryx updated its public status to state that it is working toward NTA training-provider registration and is not registered or accredited.",
    },
    {
      date: "25 Oct 2026",
      text: "Oryx published its legal identity as Oryx Polytechnic Institute, also trading as Oryx Institute.",
    },
    {
      date: "25 Oct 2026",
      text: "Website relaunched.",
    },
  ],
  af: [
    {
      date: "17 Des. 2026",
      text: "Die Corner Spa-projek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar.",
    },
    {
      date: "13 Nov. 2026",
      text: "Oryx het sy openbare status bygewerk om te stel dat dit aan NTA-opleidingsverskafferregistrasie werk en nie geregistreer of geakkrediteer is nie.",
    },
    {
      date: "25 Okt. 2026",
      text: "Oryx het sy regsentiteit gepubliseer as Oryx Polytechnic Institute, ook handelend as Oryx Institute.",
    },
    {
      date: "25 Okt. 2026",
      text: "Webwerf herbekendgestel.",
    },
  ],
};

export const RESEARCH_NOTES: ResearchNote[] = [
  {
    id: "note-1",
    number: "Research Note 1",
    year: "2026",
    title: "What a polytechnic is, and what it is for",
    lede: "The word is old, the characters are older, and the institutional idea remains useful.",
    paragraphs: [
      "A polytechnic institute teaches the made world. It covers science, engineering and technology. The word comes from two Greek roots. Poli means many and techne means craft.",
      "For Oryx, the institutional model is a direction, not a current qualification. Its working disciplines are science, engineering, technology and applied problem-solving.",
      "Oryx works toward NTA training-provider registration. Oryx will publish qualifications, cohorts and credentials only after formal approvals are confirmed.",
    ],
    sources: [
      {
        label: "Namibia Training Authority (NTA)",
        url: "https://www.nta.com.na/",
      },
      {
        label: "Namibia Qualifications Authority (NQA)",
        url: "https://www.namqa.org/",
      },
    ],
  },
  {
    id: "note-2",
    number: "Research Note 2",
    year: "2026",
    title: "38 percent, and the seats that could change it",
    lede: "The labour figures are published. The training gap is measurable.",
    paragraphs: [
      "Namibia's youth unemployment rate stood at 38.05 percent in 2025, according to the International Labour Organization estimate carried by Statista and the St. Louis Fed. The Namibia Statistics Agency labour survey of January 2025 counted 1,018,529 Namibians aged 15 to 34. Of those, 563,499 were outside the labour force, and 202,144 looked for work that was not there.",
      "The Namibia Training Authority strategic plan set a target of 45,000 vocational enrolments, recorded in the World Bank skills policy note for Namibia. The authority reported admitting 13,500 new trainees against that 45,000 target.",
      "The figures raise a practical policy question about where applied learning can operate with verified quality and honest status. Oryx conducts research and practice while it pursues registration.",
    ],
    sources: [
      {
        label: "Namibia Statistics Agency (NSA)",
        url: "https://nsa.org.na/",
      },
      {
        label: "ILOSTAT Namibia Labour Profile",
        url: "https://ilostat.ilo.org/data/country-profiles/?ref_area=NAM",
      },
      {
        label: "World Bank Documents & Reports",
        url: "https://documents.worldbank.org/en/publication/documents-reports",
      },
      {
        label: "Namibia Training Authority (NTA)",
        url: "https://www.nta.com.na/",
      },
    ],
  },
  {
    id: "note-3",
    number: "Research Note 3",
    year: "2026",
    title: "The training levy, and what employers already pay",
    lede: "Namibian employers have funded vocational training since 2014. That context shapes this institute.",
    paragraphs: [
      "Since 2014, Namibia's Vocational Education and Training Act of 2008 has placed a training levy on employers, as recorded in UNESCO's technical and vocational education country profile. Firms that need skilled workers pay toward the system that trains them.",
      "Employers need clarity on how levy, grant and rebate rules operate inside the formal training system. Oryx does not claim eligibility for those routes. Employers should check official rules with the relevant authority.",
      "Oryx works toward NTA training-provider registration. It does not claim registration, accreditation or NQF-credit status before formal confirmation.",
    ],
    sources: [
      {
        label: "UNESCO-UNEVOC Namibia TVET Profile",
        url: "https://connect.unevoc.unesco.org/home/Dynamic+TVET+Country+Profiles/country=NAM",
      },
      {
        label: "Namibia Training Authority (NTA)",
        url: "https://www.nta.com.na/",
      },
    ],
  },
  {
    id: "note-4",
    number: "Research Note 4",
    year: "2026",
    title: "Why ventures test work",
    lede: "A venture can test whether a service meets real conditions.",
    paragraphs: [
      "A business venture tests whether a service, product or process meets actual customer demand.",
      "Customer response shows whether a service holds up in practice. Corner Spa was Oryx's initial completed venture project; Oryx Institute is now exiting the project and discontinuing its work there. Other initiatives stay planned until confirmed in writing.",
      "Tools and analysis must withstand everyday customer use. A venture tests that work without presenting itself as a qualification.",
    ],
    sources: [
      {
        label: "Corner Spa project record",
        url: "/ventures/corner-spa",
      },
      {
        label: "Corner Spa archive pricing study",
        url: "/blog/corner-spa",
      },
    ],
  },
];

export const INSTITUTIONS: Record<Locale, InstitutionItem[]> = {
  en: [
    {
      slug: "unam",
      code: "UNAM",
      name: "University of Namibia",
      summary:
        "The University of Namibia publishes prospectuses and programme guidance across its schools, alongside admissions resources.",
      officialUrl: "https://www.unam.edu.na/prospectuses/",
      officialLabel: "UNAM prospectuses",
    },
    {
      slug: "nust",
      code: "NUST",
      name: "Namibia University of Science and Technology",
      summary:
        "The Namibia University of Science and Technology Postgraduate and Research Hub publishes postgraduate programmes, admissions, funding, support and research information.",
      officialUrl: "https://www.nust.na/postgraduate-research-hub",
      officialLabel: "NUST Postgraduate and Research Hub",
    },
    {
      slug: "ium",
      code: "IUM",
      name: "International University of Management",
      summary:
        "The International University of Management publishes undergraduate, postgraduate and short-course study routes, with admissions material and on-campus, online and hybrid study modes.",
      officialUrl: "https://www.ium.edu.na/study-at-ium/",
      officialLabel: "IUM study routes",
    },
    {
      slug: "nimt",
      code: "NIMT",
      name: "Namibian Institute of Mining and Technology",
      summary:
        "The Namibian Institute of Mining and Technology publishes vocational and trade-training information. Its official site states that the institution and its courses are accredited with the NQA.",
      officialUrl: "https://www.nimtnam.com/",
      officialLabel: "NIMT official site",
    },
    {
      slug: "nbs",
      code: "NBS",
      name: "Namibia Business School",
      summary:
        "Namibia Business School states that it operates under the University of Namibia Faculty of Commerce, Management and Law to deliver business education in Namibia.",
      officialUrl: "https://www.nbs.edu.na/about-us/",
      officialLabel: "NBS about page",
    },
  ],
  af: [
    {
      slug: "unam",
      code: "UNAM",
      name: "University of Namibia",
      summary:
        "UNAM publiseer prospektusse en programriglyne oor sy skole heen, saam met toelatingshulpbronne.",
      officialUrl: "https://www.unam.edu.na/prospectuses/",
      officialLabel: "UNAM-prospektusse",
    },
    {
      slug: "nust",
      code: "NUST",
      name: "Namibia University of Science and Technology",
      summary:
        "NUST se nagraadse en navorsingsentrum publiseer inligting oor nagraadse programme, toelating, befondsing, ondersteuning en navorsing.",
      officialUrl: "https://www.nust.na/postgraduate-research-hub",
      officialLabel: "NUST Postgraduate and Research Hub",
    },
    {
      slug: "ium",
      code: "IUM",
      name: "International University of Management",
      summary:
        "IUM publiseer voor- en nagraadse sowel as kortkursus-studieroetes, met toelatingsmateriaal en kampus-, aanlyn- en hibriede studiewyses.",
      officialUrl: "https://www.ium.edu.na/study-at-ium/",
      officialLabel: "IUM-studieroetes",
    },
    {
      slug: "nimt",
      code: "NIMT",
      name: "Namibian Institute of Mining and Technology",
      summary:
        "NIMT publiseer inligting oor beroeps- en ambagsopleiding. Sy amptelike webwerf verklaar dat die instelling en sy kursusse deur die NQA geakkrediteer is.",
      officialUrl: "https://www.nimtnam.com/",
      officialLabel: "NIMT se amptelike webwerf",
    },
    {
      slug: "nbs",
      code: "NBS",
      name: "Namibia Business School",
      summary:
        "NBS verklaar dat dit 'n skool onder UNAM se Fakulteit van Handel, Bestuur en Regte is om besigheidsopleiding aan die Namibiese mark te lewer.",
      officialUrl: "https://www.nbs.edu.na/about-us/",
      officialLabel: "NBS se oor-bladsy",
    },
  ],
};

export const FAQ_ITEMS: Record<Locale, FaqItem[]> = {
  en: [
    {
      question: "What work is available now?",
      answer:
        "Oryx takes on business counselling through the Owner's Desk and market research and development engagements. The Oryx office confirms scope and fees for each enquiry.",
    },
    {
      question: "When will accredited learning begin?",
      answer:
        "Oryx works toward NTA training-provider registration. It is not registered or accredited, and it does not offer accredited qualifications or NQF credits. Future learning pathways will be published after formal approvals are confirmed.",
    },
    {
      question: "How do I enquire?",
      answer:
        "Write to info@oryxinstitute.org with your name, a contact for the reply and the work or future learning area you want to discuss. The Oryx office will reply with what is available.",
    },
    {
      question: "What does Polytechnic mean?",
      answer:
        "A polytechnic institute connects science, engineering and technology with applied work. Oryx builds toward that institutional model and states its legal status as it stands.",
    },
    {
      question: "Where is the institute?",
      answer:
        "Oryx operates an office in Windhoek and is in the process of registering with the Namibia Training Authority (NTA) for a planned centre in Ongwediva. No public street address or open campus visiting hours are published before registration is confirmed.",
    },
    {
      question: "Is Oryx accredited?",
      answer:
        "No. Oryx works toward NTA training-provider registration. It is not registered with the NTA and it is not accredited by the NQA. It does not claim accredited programmes, NQF credits or a public campus.",
    },
    {
      question: "Can I visit the office?",
      answer:
        "No public visiting address or visiting instructions are published. Use the published contact routes for an enquiry.",
    },
    {
      question: "Can I read the research?",
      answer:
        "Yes. Oryx publishes research notes on this site. Every note is open to read without an account.",
    },
    {
      question: "Does Oryx work with partners?",
      answer:
        "Oryx names active working relationships only where the work is public. Tangison Technologies provides identity, technology and learning-platform services. This relationship is not an accreditation or regulatory endorsement.",
    },
    {
      question: "What is a venture?",
      answer:
        "A venture is an operating company Oryx runs to understand a sector through real service and real customers. Each venture is marked as planned, operating or completed.",
    },
    {
      question: "What is the status of Corner Spa?",
      answer:
        "The Corner Spa project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there.",
    },
    {
      question: "Where are future learning sites planned?",
      answer:
        "Oryx is in the process of registering with the Namibia Training Authority (NTA) for a planned centre in Ongwediva, and notes the Untag Guest House directory record in Omatando Village (Oshana) as a possible future hospitality site. Neither site is open yet; Oryx does not offer courses, enrolment, qualifications or accredited programmes there.",
    },
  ],
  af: [
    {
      question: "Watter werk is nou beskikbaar?",
      answer:
        "Oryx neem besigheidsadvies deur Die Eienaar se Lessenaars en marknavorsings- en ontwikkelingsopdragte aan. Omvang en fooie word deur die Oryx-kantoor vir elke navraag bevestig.",
    },
    {
      question: "Wanneer begin geakkrediteerde leer?",
      answer:
        "Oryx werk aan NTA-opleidingsverskafferregistrasie. Dit is nie geregistreer of geakkrediteer nie en bied nie geakkrediteerde kwalifikasies of NQF-krediete aan nie. Toekomstige leerpaaie word eers gepubliseer wanneer die toepaslike goedkeurings formeel bevestig is.",
    },
    {
      question: "Hoe doen ek navraag?",
      answer:
        "Skryf aan info@oryxinstitute.org met jou naam, 'n kontakbesonderheid vir die antwoord en die werk- of toekomstige leerarea wat jy wil bespreek. Die Oryx-kantoor sal noem wat beskikbaar is.",
    },
    {
      question: "Wat beteken Polytechnic?",
      answer:
        "'n Politegniese instituut verbind wetenskap, ingenieurswese en tegnologie met toegepaste probleemoplossing. Oryx bou na daardie institusionele model toe en stel sy status soos dit staan.",
    },
    {
      question: "Waar is die instituut?",
      answer:
        "Oryx het 'n kantoor in Windhoek en is besig met NTA-registrasie vir 'n beplande sentrum in Ongwediva. Geen openbare straatadres of kampus-besoekure word gepubliseer voordat registrasie bevestig is nie.",
    },
    {
      question: "Is Oryx geakkrediteer?",
      answer:
        "Nee. Oryx werk aan NTA-opleidingsverskafferregistrasie. Dit is nie by die NTA geregistreer nie en is nie deur die NQA geakkrediteer nie. Dit beweer nie geakkrediteerde programme, NQF-krediete of 'n openbare kampus nie.",
    },
    {
      question: "Kan ek die kantoor besoek?",
      answer:
        "Geen openbare besoekadres of besoekinligting word gepubliseer nie. Gebruik die goedgekeurde openbare kontakroetes vir 'n navraag.",
    },
    {
      question: "Kan ek die navorsing lees?",
      answer:
        "Ja. Oryx publiseer navorsingsnotas op hierdie webwerf. Elke nota hoort by die navorsingsprogram en is sonder 'n rekening beskikbaar.",
    },
    {
      question: "Werk Oryx met vennote?",
      answer:
        "Oryx noem aktiewe werksverhoudings slegs waar die werk openbaar is. Tangison Technologies verskaf identiteit-, tegnologie- en leerplatformdienste. Hierdie verhouding is nie 'n akkreditasie- of regulatoriese onderskrywing nie.",
    },
    {
      question: "Wat is 'n onderneming?",
      answer:
        "'n Onderneming is 'n bedryfsmaatskappy waarmee Oryx 'n sektor deur werklike diens en werklike kliënte verstaan. Elke onderneming word eerlik as beplan, bedrywend of voltooi aangeteken.",
    },
    {
      question: "Wat is die status van Corner Spa?",
      answer:
        "Die Corner Spa-projek in Windhoek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar.",
    },
    {
      question: "Waar word toekomstige leerterreine beplan?",
      answer:
        "Oryx is besig met registrasie by die Namibia Training Authority (NTA) vir 'n beplande sentrum in Ongwediva, en noem die Untag Guest House-gidsrekord in Omatando Village (Oshana) as 'n moontlike toekomstige gasvryheidsterrein. Geeneen van die terreine is nog oop nie; Oryx bied geen kursusse, inskrywings, kwalifikasies of geakkrediteerde programme daar aan nie.",
    },
  ],
};

export const CORNER_SPA_PRICES = [
  { treatment: "Full body massage with back and neck, 60 minutes", price: "N$ 500" },
  {
    treatment: "Full body massage with hot stones on the back, 60 minutes",
    price: "N$ 450",
  },
  { treatment: "Relaxing lemon grass full body massage", price: "N$ 700" },
  {
    treatment: "Back, neck and scalp massage with hot stones, 30 minutes",
    price: "N$ 250",
  },
  { treatment: "Gel overlay, hands and feet", price: "N$ 400" },
  { treatment: "Full cover gel with tips, plain", price: "N$ 350" },
  { treatment: "Waxing combo, Hollywood and underarm", price: "N$ 400" },
  { treatment: "Upper lip", price: "N$ 70" },
  { treatment: "Chin", price: "N$ 70" },
  { treatment: "Half legs", price: "N$ 250" },
  { treatment: "Full legs", price: "N$ 400" },
  { treatment: "Underarms", price: "N$ 100" },
  { treatment: "Facials", price: "Ask us for prices" },
];

export const BRAND_SWATCHES = [
  {
    name: "Ink",
    hex: "#181713",
    role: "Wordmark letters, body text, engraving lines, dark grounds",
    glyph: "Aa",
    chipClass: "swatch-chip--ink",
  },
  {
    name: "Maroon",
    hex: "#71111F",
    role: "The shield, 理工, accents, fills, CTAs",
    glyph: "理工",
    chipClass: "swatch-chip--maroon",
  },
  {
    name: "Cream",
    hex: "#F7F3EB",
    role: "The default warm archival paper page ground",
    glyph: "Aa",
    chipClass: "swatch-chip--paper",
  },
  {
    name: "Ivory",
    hex: "#FFF8EE",
    role: "Text on ink and maroon, the reverse logo",
    glyph: "Aa",
    chipClass: "swatch-chip--ivory",
  },
  {
    name: "Terracotta",
    hex: "#B5533A",
    role: "Editorial imagery and warm colour bands, never buttons or the logo",
    glyph: "Aa",
    chipClass: "swatch-chip--terracotta",
  },
  {
    name: "Sand",
    hex: "#D8C6A8",
    role: "Warm ledger paper stock and Corner Spa surfaces",
    glyph: "Aa",
    chipClass: "swatch-chip--sand",
  },
];

export const EDITORIAL_SWATCHES = [
  {
    name: "Cerulean",
    hex: "#5A9EC9",
    role: "Skies, survey plates and architectural collages",
    glyph: "01",
    chipClass: "swatch-chip--cerulean",
  },
  {
    name: "Sage",
    hex: "#5E8255",
    role: "Field plains, studio foliage and research plates",
    glyph: "02",
    chipClass: "swatch-chip--sage",
  },
  {
    name: "Ochre",
    hex: "#DF9D35",
    role: "Solar discs, mineral prisms and archive bookplates",
    glyph: "03",
    chipClass: "swatch-chip--ochre",
  },
  {
    name: "Celadon",
    hex: "#B8CDC7",
    role: "Wash basins, coastal horizon papers and subtle surfaces",
    glyph: "04",
    chipClass: "swatch-chip--celadon",
  },
  {
    name: "Plum",
    hex: "#8C5266",
    role: "Evening geology plates and monograph endpapers",
    glyph: "05",
    chipClass: "swatch-chip--plum",
  },
];

export const BRAND_DOWNLOADS = [
  {
    name: "Wordmark, SVG",
    note: "ORYX, 理工 and INSTITUTE in ink and maroon. Transparent, vector, print-ready.",
    meta: "SVG vector download",
    href: "/brand/oryx-wordmark.svg",
    previewSrc: "/brand/oryx-wordmark.svg",
    dark: false,
    tall: false,
  },
  {
    name: "Wordmark, reverse SVG",
    note: "All elements in ivory, for dark grounds. Same geometry, no other change.",
    meta: "SVG vector download",
    href: "/brand/oryx-wordmark-ivory.svg",
    previewSrc: "/brand/oryx-wordmark-ivory.svg",
    dark: true,
    tall: false,
  },
  {
    name: "Emblem and shield, SVG",
    note: "The maroon shield alone. No text inside it. Do not tilt or recolour it.",
    meta: "SVG vector download",
    href: "/brand/oryx-emblem.svg",
    previewSrc: "/brand/oryx-emblem.svg",
    dark: false,
    tall: true,
  },
  {
    name: "Emblem, reverse SVG",
    note: "The shield in ivory, for ink and maroon grounds.",
    meta: "SVG vector download",
    href: "/brand/oryx-emblem-ivory.svg",
    previewSrc: "/brand/oryx-emblem-ivory.svg",
    dark: true,
    tall: true,
  },
  {
    name: "Emblem outline watermark, SVG",
    note: "Monochrome outline shield for ultra-low opacity (4–6%) document watermarks.",
    meta: "SVG watermark download",
    href: "/brand/oryx-emblem-outline.svg",
    previewSrc: "/brand/oryx-emblem-outline.svg",
    dark: false,
    tall: true,
  },
  {
    name: "Letterhead & continuation, PDF",
    note: "Print-ready two-page white A4 letterhead and continuation sheet set in Radley and Plus Jakarta Sans.",
    meta: "2-page A4 PDF download",
    href: "/downloads/oryx-letterhead-and-continuation.pdf",
    previewSrc: "/brand/oryx-letterhead-template.svg",
    dark: false,
    tall: true,
  },
  {
    name: "Letterhead template, A4 SVG",
    note: "Page 1 white A4 letterhead with lockup header, asymmetric column, hairline watermark, and bottom-left contact block.",
    meta: "SVG letterhead Page 1",
    href: "/brand/oryx-letterhead-template.svg",
    previewSrc: "/brand/oryx-letterhead-template.svg",
    dark: false,
    tall: true,
  },
  {
    name: "Letterhead continuation, A4 SVG",
    note: "Page 2 continuation sheet matching page one margins with top hairline rule, hairline watermark, and page indicator.",
    meta: "SVG letterhead Page 2",
    href: "/brand/oryx-letterhead-continuation.svg",
    previewSrc: "/brand/oryx-letterhead-continuation.svg",
    dark: false,
    tall: true,
  },
  {
    name: "Website QR code, SVG",
    note: "Scannable vector QR code linking directly to https://oryxinstitute.org.",
    meta: "SVG QR download",
    href: "/brand/oryx-qr.svg",
    previewSrc: "/brand/oryx-qr.svg",
    dark: false,
    tall: true,
  },
  {
    name: "Word font pack, ZIP",
    note: "Installable static TTF fonts (Radley and Plus Jakarta Sans, all weights) for Microsoft Word.",
    meta: "ZIP font pack download",
    href: "/downloads/oryx-word-fonts.zip",
    previewSrc: "/brand/oryx-lockup.svg",
    dark: false,
    tall: false,
  },
  {
    name: "PNG pack, ZIP",
    note: "Wordmark and emblem, transparent backgrounds, at 256, 512, 1024 and 2048 px.",
    meta: "ZIP archive download",
    href: "/brand/oryx-png-pack.zip",
    previewSrc: "/brand/oryx-lockup.svg",
    dark: false,
    tall: false,
  },
];

export const BRAND_SPECIMENS = [
  {
    src: "/brand/oryx-emblem.svg",
    alt: "The maroon shield at large size",
    caption: "The shield specimen",
    terracotta: false,
  },
  {
    src: "/images/studio/oryx-institute-plate.webp",
    alt: "Engraved Namibian oryx head on handmade deckle cotton paper layered over terracotta and deep teal geometric circles",
    caption: "Oryx plate specimen",
    terracotta: false,
  },
  {
    src: "/images/oryx/oryx-plains.webp",
    alt: "Wild Namibian oryx standing on sunlit Namib gravel plains",
    caption: "Desert presence specimen",
    terracotta: false,
  },
  {
    src: "/images/oryx/oryx-monograph-folio.webp",
    alt: "Hand-stitched cream monograph folio with deep maroon ribbon resting on travertine stone",
    caption: "Monograph specimen",
    terracotta: true,
  },
];

export const APPROVED_LINES = [
  '"Looks harmless. Is not." From the recruitment flyer.',
  '"Good work begins with evidence and finishes with care." From Oryx Institute.',
  '"Research, practice and companies that prove the work." From Oryx Institute.',
  '"Quiet work, decisive finishes." From the strategy notes.',
  '"Decisions, not decks." From the practice.',
  '"Evidence before money moves." From Market Research and Development.',
  '"Every figure carries its source, or it does not ship." From the research notes.',
  '"What is not ready, says so." From the register.',
  '"Say the thing. Stop." From the voice guide.',
  '"Quiet is a register, not a volume." From the voice guide.',
  '"Never claim what the print kit does not print." From the brand guide.',
];

export const PRIVACY_SECTIONS: Record<Locale, LegalSection[]> = {
  en: [
    {
      title: "1. Data controller and contact details",
      paragraphs: [
        "This website is operated by Oryx Polytechnic Institute (also trading as Oryx Institute) in Namibia. For privacy requests, data access, corrections or erasure, write to info@oryxinstitute.org or call +264 83 676 4338.",
      ],
    },
    {
      title: "2. Personal information collected via forms and correspondence",
      paragraphs: [
        "When you submit the online enquiry form on /apply, we collect only what you provide: your name, preferred reply channel, email address or phone number, area of interest, optional message body, and confirmation that you read this policy. The form is sent directly to our office inbox via Brevo transactional email (api.brevo.com), and an acknowledgement email is sent back to you if you choose email reply. You may also prepare a draft and send it using your own email client or WhatsApp.",
        "If you subscribe to Institute Dispatch updates, your email address, optional name, language preference, and consent timestamp are recorded in Brevo so we can send published research notes and register announcements. Every dispatch includes a signed one-click unsubscribe link.",
        "While you type in the enquiry form, your browser temporarily stores an unsent draft in sessionStorage ('oryx-apply-draft-v1') so accidental refreshes do not erase your text. This draft stays in your tab until cleared or submitted.",
        "Recruitment is currently closed. When recruitment opens in future, applications sent voluntarily contain contact details, CVs and work samples used solely for hiring evaluation.",
      ],
    },
    {
      title: "3. Third-party service providers and international transfers",
      paragraphs: [
        "This website is hosted on Vercel infrastructure, which processes standard technical request logs (such as IP address, user agent and timestamps) to deliver pages reliably and mitigate abuse.",
        "Transactional enquiry emails and optional Institute Dispatch subscriptions are processed by Brevo (Sendinblue SAS, headquartered in France/EU). If you accept optional analytics via our cookie banner, Vercel Analytics collects aggregated, cookieless page-view and interaction metrics.",
        "Because we communicate with readers and international supporters worldwide, data processed by Vercel or Brevo may be transferred outside Namibia under those providers' contractual security safeguards. When you open WhatsApp or your own email app, those platforms' own privacy policies apply.",
      ],
    },
    {
      title: "4. Legal bases and how we use information",
      paragraphs: [
        "We process enquiries to respond to your request and take steps toward a written engagement scope (legitimate interest / pre-contractual request). Optional dispatch emails and optional website analytics rely strictly on your explicit consent, which you can withdraw at any time.",
        "We do not sell, rent or trade personal information, nor run behavioural advertising trackers or profiling.",
      ],
    },
    {
      title: "5. Data retention",
      paragraphs: [
        "Enquiry correspondence that does not lead to an engagement is reviewed and deleted within 12 months of the last reply. Active advisory or research engagement records and invoices are kept for 5 years to meet Namibian commercial and accounting duties. Institute Dispatch contacts are kept until you unsubscribe or request removal. Unsent form drafts in sessionStorage clear when you submit, reset or close the browser tab.",
      ],
    },
    {
      title: "6. Your privacy rights",
      paragraphs: [
        "Under Namibian privacy principles and, where applicable for international visitors, GDPR/UK GDPR standards, you may request access to your personal data, correction of inaccurate records, erasure, restriction of processing, portability, or withdrawal of consent. Send requests to info@oryxinstitute.org; we acknowledge within 2 working days and aim to complete verified requests within 30 calendar days.",
      ],
    },
    {
      title: "7. Security, breach handling and updates",
      paragraphs: [
        "All site traffic is encrypted via HTTPS/TLS. API routes enforce origin checks, input validation, spam filtering and rate limits, and server logs omit message bodies and personal email addresses. Access to office correspondence is restricted to authorised personnel. Updates to this policy apply from the review date stated on this page.",
      ],
    },
  ],
  af: [
    {
      title: "1. Verantwoordelike party en kontakbesonderhede",
      paragraphs: [
        "Hierdie webwerf word bedryf deur Oryx Polytechnic Institute (ook handelend as Oryx Instituut) in Namibië. Vir privaatheidsvrae, toegang, regstellings of skrapping, skryf aan info@oryxinstitute.org of skakel +264 83 676 4338.",
      ],
    },
    {
      title: "2. Persoonlike inligting deur vorms en korrespondensie",
      paragraphs: [
        "Wanneer jy die aanlyn navraagvorm op /af/apply indien, versamel ons slegs wat jy gee: jou naam, voorkeur-antwoorkanaal, e-posadres of telefoonnommer, belangstellingsveld, opsionele boodskap en toestemming. Die vorm word deur Brevo transaksie-e-pos (api.brevo.com) aan ons kantoor afgelewer, met 'n bevestigings-e-pos as jy e-pos antwoord gekies het.",
        "As jy op Instituut-briewe inteken, word jou e-posadres, opsionele naam en taalkeuse in Brevo gestoor. Elke uitgawe bevat 'n getekende een-klik-uitskryfskakel.",
        "Terwyl jy in die navraagvorm tik, stoor jou blaaier tydelik 'n konsep in sessionStorage ('oryx-apply-draft-v1') totdat jy dit indien, herstel of die oortjie toemaak.",
        "Werwing is tans gesluit. Wanneer dit in die toekoms oopmaak, word vrywillige aansoeke uitsluitlik vir aanstellingsevaluasie gebruik.",
      ],
    },
    {
      title: "3. Derdeparty-diensverskaffers en internasionale oordrag",
      paragraphs: [
        "Hierdie webwerf loop op Vercel-infrastruktuur vir betroubare aflewering en misbruikvoorkoming.",
        "Transaksie-e-posse en opsionele intekeninge word deur Brevo (EU/Frankryk) verwerk. Opsionele Vercel Analytics laai slegs nadat jy toestemming in die koekiebanier aanvaar.",
        "Vir internasionale lesers en ondersteuners geld toepaslike kontraktuele sekuriteitsmaatreëls van ons verskaffers. Eksterne platforms soos WhatsApp val onder hul eie privaatheidsbeleide.",
      ],
    },
    {
      title: "4. Regsgronde en gebruik van inligting",
      paragraphs: [
        "Ons verwerk navrae om op jou versoek te reageer en 'n skriftelike omvang voor te berei. Opsionele nuusbriewe en opsionele analitika berus uitsluitlik op jou uitdruklike toestemming. Ons verkoop, verhuur of verhandel nie persoonlike data nie.",
      ],
    },
    {
      title: "5. Databewaringstydperk",
      paragraphs: [
        "Algemene navrae wat nie tot 'n opdrag lei nie word binne 12 maande na die laaste antwoord geskrap. Aktiewe advies- en navorsingsrekords word vir 5 jaar vir Namibiese rekeningkundige verpligtinge gehou. Instituut-briewe kontakte bly gestoor totdat jy uitskryf.",
      ],
    },
    {
      title: "6. Jou privaatheidsregte",
      paragraphs: [
        "Jy mag toegang tot jou data, regstelling, skrapping, beperking of intrekking van toestemming versoek (inklusief GDPR/UK GDPR-standaarde waar van toepassing). Skryf aan info@oryxinstitute.org; ons erken binne 2 werksdae en handel geverifieerde versoeke binne 30 kalenderdae af.",
      ],
    },
    {
      title: "7. Sekuriteit en wysigings",
      paragraphs: [
        "Alle verkeer word via HTTPS/TLS geënkripteer. API-roetes pas oorsprongkontroles, validering en versoekbeperkings toe. Wysigings tree in werking vanaf die hersieningsdatum op hierdie bladsy.",
      ],
    },
  ],
};

export const TERMS_SECTIONS: Record<Locale, LegalSection[]> = {
  en: [
    {
      title: "1. Website purpose and usage rules",
      paragraphs: [
        "This website presents public information on Oryx Polytechnic Institute, our active advisory and research practices and operating ventures. You agree to use the site lawfully and not interfere with automated security controls, scraping limits or site availability.",
      ],
    },
    {
      title: "2. Quotes, pricing and scoped engagements",
      paragraphs: [
        "Sending an enquiry opens a scope conversation; it does not bind either party into a paid mandate. Fees, deliverables, payment schedules and timelines for Owner's Desk counsel or Market R&D studies are confirmed in Namibian dollars (NAD) in a written agreement or invoice before work starts.",
        "The Corner Spa operating project is now complete and Oryx Institute is exiting the project and discontinuing its work there; archived treatment pricing remains on the record solely as historical documentation.",
      ],
    },
    {
      title: "3. User responsibilities and accuracy of information",
      paragraphs: [
        "When submitting an enquiry, you are responsible for providing accurate contact details and confirming that any business brief you share does not infringe third-party confidentiality or intellectual property rights.",
      ],
    },
    {
      title: "4. Regulatory position, payment verification and disclosures",
      paragraphs: [
        "Oryx Polytechnic Institute is working toward Namibia Training Authority (NTA) training-provider registration. Until formal written registration and NQA accreditation are confirmed, Oryx does not offer accredited programmes, NQF credits, enrolled qualifications or a public campus, and accepts no tuition deposits, bursary administration fees, or online card payments.",
        "Payment verification notice: Pay only against a written invoice sent from info@oryxinstitute.org and confirm banking details independently if you are unsure. Report suspicious requests immediately to info@oryxinstitute.org.",
      ],
    },
    {
      title: "5. Intellectual property rights",
      paragraphs: [
        "All original editorial essays, research notes, layout systems, the Oryx wordmark and the maroon shield mark remain the intellectual property of Oryx Polytechnic Institute. Brief citations with clear attribution and a link to this site are welcome; commercial republication or misleading use of the marks is prohibited.",
      ],
    },
    {
      title: "6. Limitation of liability and external channels",
      paragraphs: [
        "Published website notes are provided in good faith as informational material. To the fullest extent permitted under Namibian law, Oryx disclaims liability for indirect or consequential losses arising from site downtime or reliance on general articles without a signed written engagement letter. External communications channels (such as email and WhatsApp) are governed by their operators' terms.",
      ],
    },
    {
      title: "7. Governing law and disputes",
      paragraphs: [
        "These terms and any written engagement entered through the Windhoek office are governed by and construed in accordance with the laws of the Republic of Namibia. Written notices and disputes may be directed to info@oryxinstitute.org.",
      ],
    },
  ],
  af: [
    {
      title: "1. Doel van die webwerf en gebruiksreëls",
      paragraphs: [
        "Hierdie webwerf verskaf openbare inligting oor Oryx Polytechnic Institute, ons aktiewe advies- en navorsingspraktyk en ondernemingsrekord. Jy stem in om die webwerf wettig te gebruik en nie sekuriteitsmaatreëls of beskikbaarheid te belemmer nie.",
      ],
    },
    {
      title: "2. Kwotasies, pryse en skriftelike opdragte",
      paragraphs: [
        "'n Navraag open 'n gesprek oor omvang en skep op sigself geen betaalde verpligting nie. Fooie in Namibiese dollar (N$), lewerbares en tydlyne vir Die Eienaar se Lessenaars of Marknavorsing word vooraf skriftelik bevestig voordat werk begin.",
        "Die Corner Spa-projek is nou voltooi en Oryx Instituut verlaat die projek en staak sy werk daar; geargiveerde pryse word slegs as historiese rekord getoon.",
      ],
    },
    {
      title: "3. Gebruikersverantwoordelikhede",
      paragraphs: [
        "Wanneer jy 'n navraag opstel, is jy verantwoordelik vir akkurate kontakbesonderhede en om te verseker dat inligting wat jy deel nie derdeparty-vertroulikheid skend nie.",
      ],
    },
    {
      title: "4. Regulatoriese status en betalingsverifikasie",
      paragraphs: [
        "Oryx werk aan registrasie as opleidingsverskaffer by die Namibia Training Authority (NTA). Tot formele skriftelike registrasie en NQA-akkreditasie bevestig is, bied Oryx geen geakkrediteerde programme, NQF-krediete of openbare kampus aan nie en neem geen klasgelde, deposito's of aanlyn kaartbetalings nie.",
        "Betalingswaarskuwing: Betaal slegs op grond van 'n skriftelike faktuur vanaf info@oryxinstitute.org en bevestig bankbesonderhede onafhanklik as jy twyfel. Meld verdagte versoeke onmiddellik aan info@oryxinstitute.org.",
      ],
    },
    {
      title: "5. Intellektuele eiendomsreg",
      paragraphs: [
        "Alle oorspronklike navorsingsnotas, tekste, die Oryx-woordmerk en maroen skild behoort aan Oryx Polytechnic Institute. Aanhalings met bronerkenning is welkom; misleidende gebruik of herpublikasie sonder toestemming word verbied.",
      ],
    },
    {
      title: "6. Beperking van aanspreeklikheid en eksterne skakels",
      paragraphs: [
        "Inhoud word ter goeder trou as openbare inligting aangebied. Sover die Namibiese reg dit toelaat, word aanspreeklikheid vir indirekte verliese sonder 'n getekende skriftelike ooreenkoms uitgesluit. Eksterne kanale soos e-pos en WhatsApp werk volgens hul eie voorwaardes.",
      ],
    },
    {
      title: "7. Toepaslike reg",
      paragraphs: [
        "Hierdie voorwaardes en skriftelike opdragte word beheers deur die wette van die Republiek van Namibië. Skriftelike kennisgewings kan aan info@oryxinstitute.org gestuur word.",
      ],
    },
  ],
};

export const COOKIE_SECTIONS: Record<Locale, LegalSection[]> = {
  en: [
    {
      title: "1. What browser storage and cookies this site uses",
      paragraphs: [
        "Oryx Polytechnic Institute runs without advertising cookies or cross-site tracking pixels. We use strictly limited browser storage keys for site functionality, and optional analytics scripts load only after you choose Accept in the consent banner.",
      ],
    },
    {
      title: "2. Essential and functional storage keys",
      paragraphs: [
        "Consent state ('oryx-cookie-consent' in localStorage): records whether you chose Accept or Decline so the banner does not repeat on every page.",
        "Theme preference ('oryx-theme' in localStorage): stores your choice between light archival paper and dark reading mode.",
        "Enquiry form draft ('oryx-apply-draft-v1' in sessionStorage): temporarily holds your unsent /apply brief in the current browser tab so a refresh does not discard your typing.",
      ],
    },
    {
      title: "3. Optional analytics (loaded only after consent)",
      paragraphs: [
        "If you select Accept, Vercel Analytics loads to record aggregated, cookieless page views and basic interaction events (such as clicking WhatsApp or submitting an enquiry). If you select Decline or have not yet responded, Vercel Analytics scripts and custom tracking events remain blocked.",
      ],
    },
    {
      title: "4. External links and third-party embeds",
      paragraphs: [
        "No third-party booking portals, advertising iframes or social tracking widgets are embedded in Oryx Institute pages.",
      ],
    },
    {
      title: "5. Managing or withdrawing your choice",
      paragraphs: [
        "You can change or reset your decision anytime using the Cookie settings button in the footer, the Reset cookie preference button on this page, or your browser's site-data settings.",
      ],
    },
  ],
  af: [
    {
      title: "1. Watter blaaierberging en koekies hierdie webwerf gebruik",
      paragraphs: [
        "Oryx Instituut gebruik geen advertensiekoekies of kruiswerf-spoorsnyers nie. Ons gebruik slegs minimale blaaierberging vir funksionaliteit, en opsionele analitika laai slegs nadat jy Aanvaar in die toestemmingsbanier kies.",
      ],
    },
    {
      title: "2. Noodsaaklike en funksionele sleutels",
      paragraphs: [
        "Toestemmingstatus ('oryx-cookie-consent' in localStorage): stoor of jy Aanvaar of Weier gekies het.",
        "Tema-voorkeur ('oryx-theme' in localStorage): stoor jou keuse tussen ligte en donker leesmodus.",
        "Navraagkonsep ('oryx-apply-draft-v1' in sessionStorage): bewaar jou ongestuurde /af/apply-konsep tydelik in die huidige oortjie.",
      ],
    },
    {
      title: "3. Opsionele analitika (slegs na toestemming)",
      paragraphs: [
        "Slegs as jy Aanvaar kies, laai Vercel Analytics om koekievrye, saamgevatte bladsybesoeke en basiese klikgebeurtenisse te meet. As jy Weier of nog nie gekies het nie, word geen analitikaskrifte gelaai nie.",
      ],
    },
    {
      title: "4. Eksterne platforms",
      paragraphs: [
        "Geen derdeparty-besprekingsportale, advertensierame of sosiale spoorsnyers word op Oryx Instituut se bladsye gelaai nie.",
      ],
    },
    {
      title: "5. Hoe om jou keuse te verander",
      paragraphs: [
        "Gebruik die Koekie-instellings-knoppie in die voetskrif, die Herstel-knoppie op hierdie bladsy of jou blaaier se data-instellings.",
      ],
    },
  ],
};

export const REFUND_SECTIONS: Record<Locale, LegalSection[]> = {
  en: [
    {
      title: "1. Scope of this policy",
      paragraphs: [
        "This policy governs cancellations, rescheduling, modifications, disputes and refunds across Oryx Institute's active services: Owner's Desk business counselling and Market R&D engagements.",
      ],
    },
    {
      title: "2. Owner's Desk advisory sessions",
      paragraphs: [
        "Once a date, scope and fee in Namibian dollars are confirmed in writing, you may reschedule or cancel free of charge with at least 24 hours' notice by emailing info@oryxinstitute.org or messaging +264 83 676 4338.",
        "If an advance fee has been paid and cancellation occurs at least 24 hours ahead of the session, you may choose either a rescheduled slot within 30 days or a 100% refund. Cancellations inside 24 hours or missed sessions without prior notice may forfeit up to 50% of the session fee to cover reserved advisor time, unless exceptional verified circumstances apply.",
      ],
    },
    {
      title: "3. Market R&D feasibility and research mandates",
      paragraphs: [
        "Commissioned Market R&D work is scoped in written stages before work starts. You may pause or cancel a study by written notice at any stage.",
        "Where fieldwork or analysis has not yet started, unearned deposits are refunded in full. Where a milestone is already in progress or delivered, billing is settled strictly pro-rata for completed verified research hours and delivered outputs outlined in your mandate letter, and any remaining unearned balance is refunded.",
      ],
    },
    {
      title: "4. Completed ventures (Corner Spa exit notice)",
      paragraphs: [
        "The Corner Spa project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there. Queries regarding prior Oryx advisory documentation can be sent to info@oryxinstitute.org.",
      ],
    },
    {
      title: "5. Pre-registration polytechnic courses notice",
      paragraphs: [
        "Because Oryx Polytechnic Institute is working toward NTA training-provider registration, it does not enrol cohorts or collect tuition fees or application deposits prior to formal approval. Anyone requesting advance tuition payment in Oryx's name should report it immediately to info@oryxinstitute.org.",
      ],
    },
    {
      title: "6. Refund timelines and dispute resolution",
      paragraphs: [
        "To request a modification, refund or review of a billing dispute, write to info@oryxinstitute.org with your invoice or booking reference and full details. Our office acknowledges written requests within 2 business days and issues a decision within 5 business days.",
        "Approved refunds are settled by Namibian Electronic Funds Transfer (EFT) back to the original payer bank account within 7 to 14 business days of confirmation.",
      ],
    },
  ],
  af: [
    {
      title: "1. Omvang van hierdie beleid",
      paragraphs: [
        "Hierdie beleid dek kansellasies, verskuiwings, wysigings, geskille en terugbetalings vir Oryx Instituut se aktiewe dienste: Die Eienaar se Lessenaars en Marknavorsingsopdragte.",
      ],
    },
    {
      title: "2. Die Eienaar se Lessenaars-sessies",
      paragraphs: [
        "Nadat 'n datum en N$-fooi skriftelik bevestig is, kan jy gratis kanselleer of verskuif met minstens 24 uur kennisgewing via info@oryxinstitute.org of +264 83 676 4338.",
        "Waar vooruitbetaling gemaak is en kansellasie minstens 24 uur vooraf geskied, kan jy kies tussen 'n nuwe datum binne 30 dae of 'n volle terugbetaling. Kansellasies binne 24 uur sonder buitengewone rede kan tot 50% van die sessiefooi behou.",
      ],
    },
    {
      title: "3. Marknavorsing en ontwikkelingsopdragte",
      paragraphs: [
        "Markstudies word in skriftelike fases vooraf bevestig. Jy kan enige tyd skriftelik kanselleer. Ongebruikte deposito's voor aanvang word ten volle terugbetaal; waar navorsingswerk reeds begin of gelewer is, word slegs pro-rata vir voltooide mylpale afgereken en enige oorblywende saldo terugbetaal.",
      ],
    },
    {
      title: "4. Voltooide onderneming (Corner Spa-onttrekking)",
      paragraphs: [
        "Die Corner Spa-projek in Windhoek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar. Navrae oor vorige dokumentasie kan aan info@oryxinstitute.org gerig word.",
      ],
    },
    {
      title: "5. Geen klasgelde voor NTA-registrasie",
      paragraphs: [
        "Oryx aanvaar geen aansoek- of studiegelddeposito's voordat formele NTA-registrasie bevestig is nie.",
      ],
    },
    {
      title: "6. Terugbetalingstydlyn en geskille",
      paragraphs: [
        "Rig versoeke of geskille skriftelik aan info@oryxinstitute.org met jou verwysingsnommer. Goedgekeurde terugbetalings word binne 7 tot 14 werksdae per Namibiese EFT terug na die oorspronklike rekening uitbetaal.",
      ],
    },
  ],
};

export const ACCESSIBILITY_SECTIONS: Record<Locale, LegalSection[]> = {
  en: [
    {
      title: "1. Conformance status and WCAG 2.2 AA target",
      paragraphs: [
        "Oryx Polytechnic Institute aims to conform to Web Content Accessibility Guidelines (WCAG) 2.2 Level AA across all public English and Afrikaans pages.",
      ],
    },
    {
      title: "2. Technical measures implemented across this site",
      paragraphs: [
        "Every route outputs full semantic document structure in initial server-rendered HTML with language-accurate attributes (lang=\"en\" on English pages and lang=\"af\" on /af pages), a skip-to-content bypass link, visible keyboard focus indicators, modal background inert isolation and prefers-reduced-motion respect.",
        "Interactive controls maintain at least 44px touch targets on mobile layouts and colour combinations meet minimum WCAG AA contrast ratios.",
      ],
    },
    {
      title: "3. Venture archive pages",
      paragraphs: [
        "Completed venture archive documentation (such as the Corner Spa exit record and historical service summary) is rendered natively in clean, accessible HTML text and structured lists inside Oryx Institute pages.",
      ],
    },
    {
      title: "4. Feedback and barrier reporting",
      paragraphs: [
        "If you encounter any accessibility barrier, screen-reader conflict or contrast issue, please contact info@oryxinstitute.org or call +264 83 676 4338 (Mon–Fri 08:00–17:00 CAT). The office acknowledges requests within 2 working days and aims to resolve verified issues promptly.",
      ],
    },
  ],
  af: [
    {
      title: "1. Nakomingstatus en WCAG 2.2 Vlak AA-teiken",
      paragraphs: [
        "Oryx Polytechnic Institute streef daarna om aan WCAG 2.2 Vlak AA oor alle openbare Engelse en Afrikaanse bladsye te voldoen.",
      ],
    },
    {
      title: "2. Tegniese maatreëls op hierdie webwerf",
      paragraphs: [
        "Elke roete lewer volledige semantiese HTML vanaf die bediener met die korrekte taalaanduiding (lang=\"en\" of lang=\"af\"), 'n spring-na-inhoud-skakel, sigbare fokusringe, dialoog-isolasie (inert) en volle ondersteuning vir verminderde beweging.",
        "Interaktiewe kontroles hou minstens 44px-raakteikens op mobiele skerms en kleurkontras voldoen aan WCAG AA-standaarde.",
      ],
    },
    {
      title: "3. Argiefbladsye vir ondernemings",
      paragraphs: [
        "Voltooide projekdokumentasie (soos die Corner Spa-onttrekkingsrekord) word regstreeks in toeganklike HTML-teks op Oryx Instituut se bladsye aangebied.",
      ],
    },
    {
      title: "4. Meld 'n toeganklikheidsprobleem aan",
      paragraphs: [
        "Kontak info@oryxinstitute.org of +264 83 676 4338 (Ma–Vr 08:00–17:00 CAT) as jy enige probleem ondervind. Die kantoor reageer binne 2 werksdae.",
      ],
    },
  ],
};

export const SEARCH_INDEX: SearchEntry[] = [
  // English pages
  {
    id: "en-home",
    path: "/",
    locale: "en",
    group: "Institute",
    title: "Oryx Institute.",
    excerpt: "A new polytechnic for Namibia that works through research, practice and ventures.",
    keywords: "home overview owners desk market r&d corner spa register",
  },
  {
    id: "en-research",
    path: "/research",
    locale: "en",
    group: "Research",
    title: "Namibian Market Research and Research Notes",
    excerpt: "Published notes with sources on polytechnic education, 38.05 percent youth unemployment, the VET levy, and ventures.",
    keywords: "research note 1 2 3 4 market r&d nta levy youth unemployment",
  },
  {
    id: "en-practice",
    path: "/practice",
    locale: "en",
    group: "Practice",
    title: "Business Counselling and Market Research",
    excerpt: "Owner's Desk one-on-one counselling and Market Research and Development engagements with written outcomes.",
    keywords: "owners desk counselling feasibility sizing route to market",
  },
  {
    id: "en-ventures",
    path: "/ventures",
    locale: "en",
    group: "Ventures",
    title: "Oryx Ventures and Corner Spa Completion Record",
    excerpt: "Small operating companies through which the institute studies sectors, including the completed Corner Spa project from which Oryx is exiting.",
    keywords: "ventures corner spa windhoek exit completed",
  },
  {
    id: "en-ventures-spa",
    path: "/ventures/corner-spa",
    locale: "en",
    group: "Ventures",
    title: "Corner Spa Completed Project & Exit Record",
    excerpt: "The Corner Spa project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there.",
    keywords: "corner spa completed exit windhoek venture archive",
  },
  {
    id: "en-corner-spa",
    path: "/corner-spa",
    locale: "en",
    group: "Ventures",
    title: "Corner Spa Project Archive",
    excerpt: "Archive notice recording that the Corner Spa project is complete and Oryx Institute is exiting the project.",
    keywords: "corner spa archive exit completed",
  },
  {
    id: "en-register",
    path: "/register",
    locale: "en",
    group: "Record",
    title: "The Public Register",
    excerpt: "Dated institutional updates covering NTA registration status, legal identity and the relaunch.",
    keywords: "register ledger updates dates legal identity",
  },
  {
    id: "en-status",
    path: "/status",
    locale: "en",
    group: "Regulatory",
    title: "Institutional Status",
    excerpt: "Working toward NTA training-provider registration. Not registered or accredited by NTA or NQA.",
    keywords: "status accreditation nta nqa tangison technologies",
  },
  {
    id: "en-about",
    path: "/about",
    locale: "en",
    group: "Institute",
    title: "About Oryx Institute",
    excerpt: "Made for Namibia. Built to travel. Covers active work and planned future sites at Ongwediva and Untag Guest House.",
    keywords: "about namibia windhoek ongwediva untag guest house omatando",
  },
  {
    id: "en-tangi",
    path: "/tangi",
    locale: "en",
    group: "People",
    title: "Tangi Iigonda, Founder",
    excerpt: "Founder of Oryx Institute; Founder and Director of Tangison Technologies.",
    keywords: "tangi iigonda founder tangison gemsweb digital",
  },
  {
    id: "en-brand",
    path: "/brand",
    locale: "en",
    group: "Identity",
    title: "The Brand Register",
    excerpt: "Wordmark, shield emblem, colour codes #181713, #71111F and #F7F3EB, clearspace, print kit, specimens and voice.",
    keywords: "brand logo svg png download swatches print kit specimens voice",
  },
  {
    id: "en-apply",
    path: "/apply",
    locale: "en",
    group: "Office",
    title: "Enquire About Oryx Practice and Research",
    excerpt: "Prepare an email to info@oryxinstitute.org for Owner's Desk or Market Research and Development.",
    keywords: "enquire apply form mailto office",
  },
  {
    id: "en-portal",
    path: "/portal",
    locale: "en",
    group: "Institute",
    title: "Student Portal (Coming Soon)",
    excerpt: "Dedicated workspace for enrolled learners, cohort timetables and verified records, currently in build.",
    keywords: "student portal login sign in coming soon records cohorts",
  },
  {
    id: "en-careers",
    path: "/careers",
    locale: "en",
    group: "Office",
    title: "Careers at Oryx",
    excerpt: "Recruitment is closed and no vacancies are open.",
    keywords: "careers jobs vacancies recruitment",
  },
  {
    id: "en-institutions",
    path: "/institutions",
    locale: "en",
    group: "Reference",
    title: "Namibian education routes",
    excerpt: "Independent public reference guide to UNAM, NUST, IUM, NIMT and NBS.",
    keywords: "institutions unam nust ium nimt nbs education routes",
  },
  {
    id: "en-thanks",
    path: "/thanks",
    locale: "en",
    group: "Recognition",
    title: "A public thank-you",
    excerpt: "Independent recognition of UNAM, NUST, IUM, NIMT and NBS.",
    keywords: "thanks gratitude unam nust ium nimt nbs",
  },
  {
    id: "en-announcements",
    path: "/announcements",
    locale: "en",
    group: "Announcements",
    title: "Announcements and Speakers",
    excerpt: "Confirmed institutional notices, public talks and practice updates.",
    keywords: "announcements speakers talks colloquia notices",
  },
  {
    id: "en-blog",
    path: "/blog",
    locale: "en",
    group: "Blog",
    title: "Notes from the practice",
    excerpt: "Dated notes on active work, collaborations and ventures.",
    keywords: "blog notes updates",
  },
  {
    id: "en-blog-spa",
    path: "/blog/corner-spa",
    locale: "en",
    group: "Blog",
    title: "Corner Spa, Oryx's first operating venture",
    excerpt: "Treatment list, Namibian dollar prices, and WhatsApp booking details for Corner Spa.",
    keywords: "corner spa prices massage nails waxing facials whatsapp",
  },
  {
    id: "en-contact",
    path: "/contact",
    locale: "en",
    group: "Office",
    title: "Contact and Links",
    excerpt: "Call or WhatsApp +264 83 676 4338, email info@oryxinstitute.org, and official social channels.",
    keywords: "contact phone whatsapp email social",
  },
  {
    id: "en-links",
    path: "/links",
    locale: "en",
    group: "Directory",
    title: "Oryx Links",
    excerpt: "Official contact routes, QR code, active work, and social channels in one place.",
    keywords: "links qr directory social",
  },
  {
    id: "en-faq",
    path: "/faq",
    locale: "en",
    group: "Questions",
    title: "Questions and answers",
    excerpt: "Answers on active work, NTA registration, accreditation, Corner Spa, and planned sites.",
    keywords: "faq questions answers accreditation untag ongwediva",
  },
  {
    id: "en-privacy",
    path: "/legal/privacy",
    locale: "en",
    group: "Legal",
    title: "Privacy Policy",
    excerpt: "How the site handles enquiries, mailto drafts, and external services.",
    keywords: "privacy policy legal cookies",
  },
  {
    id: "en-terms",
    path: "/legal/terms",
    locale: "en",
    group: "Legal",
    title: "Terms of Service",
    excerpt: "Usage terms, scoping rules, intellectual property and Namibian governing law.",
    keywords: "terms service legal conditions namibia",
  },
  {
    id: "en-cookies",
    path: "/legal/cookies",
    locale: "en",
    group: "Legal",
    title: "Cookie Policy",
    excerpt: "Essential browser storage for theme and consent choices without ad tracking.",
    keywords: "cookies localstorage privacy consent settings",
  },
  {
    id: "en-refund",
    path: "/legal/refund-policy",
    locale: "en",
    group: "Legal",
    title: "Refund and Cancellation Policy",
    excerpt: "Cancellation notice windows, scoped mandate settlement and 7-14 day EFT refunds.",
    keywords: "refund cancellation policy disputes Rescheduling eft",
  },
  // Afrikaans pages
  {
    id: "af-home",
    path: "/af",
    locale: "af",
    group: "Instituut",
    title: "Oryx Instituut.",
    excerpt: "'n Nuwe politegniese instituut vir Namibië wat deur navorsing, praktyk en ondernemings werk.",
    keywords: "tuis oorsig eienaar lessenaars marknavorsing corner spa register",
  },
  {
    id: "af-research",
    path: "/af/research",
    locale: "af",
    group: "Navorsing",
    title: "Namibiese Marknavorsing en Navorsingsnotas",
    excerpt: "Gepubliseerde notas met bronne oor politegniese onderwys, jeugwerkloosheid en ondernemings.",
    keywords: "navorsing notas marknavorsing nta",
  },
  {
    id: "af-practice",
    path: "/af/practice",
    locale: "af",
    group: "Praktyk",
    title: "Besigheidsadvies en Marknavorsing",
    excerpt: "Die Eienaar se Lessenaars en Marknavorsing en ontwikkeling met skriftelike uitkomste.",
    keywords: "praktyk besigheidsadvies uitvoerbaarheid",
  },
  {
    id: "af-ventures",
    path: "/af/ventures",
    locale: "af",
    group: "Ondernemings",
    title: "Oryx Ondernemings en Corner Spa-voltooiingsrekord",
    excerpt: "Klein maatskappye waardeur die instituut sektore ondersoek, insluitend die voltooide Corner Spa-projek waaruit Oryx nou onttrek.",
    keywords: "ondernemings corner spa voltooi onttrek windhoek",
  },
  {
    id: "af-ventures-spa",
    path: "/af/ventures/corner-spa",
    locale: "af",
    group: "Ondernemings",
    title: "Corner Spa Voltooide Projek & Onttrekkingsrekord",
    excerpt: "Die Corner Spa-projek in Windhoek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar.",
    keywords: "corner spa voltooi onttrek",
  },
  {
    id: "af-corner-spa",
    path: "/af/corner-spa",
    locale: "af",
    group: "Ondernemings",
    title: "Corner Spa Argiefrekord",
    excerpt: "Argiefkennisgewing dat die Corner Spa-projek voltooi is en Oryx Instituut sy werk daar staak.",
    keywords: "corner spa argief voltooi onttrek",
  },
  {
    id: "af-register",
    path: "/af/register",
    locale: "af",
    group: "Rekord",
    title: "Die openbare register",
    excerpt: "Gedateerde institusionele opdaterings en bevestigde openbare feite.",
    keywords: "register opdaterings",
  },
  {
    id: "af-status",
    path: "/af/status",
    locale: "af",
    group: "Regulatories",
    title: "Institusionele Status",
    excerpt: "Werk aan registrasie by die Namibia Training Authority. Nie geregistreer of geakkrediteer nie.",
    keywords: "status akkreditasie nta nqa",
  },
  {
    id: "af-about",
    path: "/af/about",
    locale: "af",
    group: "Instituut",
    title: "Oor Oryx Instituut",
    excerpt: "Vir Namibië gemaak. Gebou om te reis.",
    keywords: "oor ons ongwediva untag",
  },
  {
    id: "af-tangi",
    path: "/af/tangi",
    locale: "af",
    group: "Mense",
    title: "Tangi Iigonda, Stigter",
    excerpt: "Stigter van Oryx Instituut; Stigter en Direkteur van Tangison Technologies.",
    keywords: "tangi iigonda stigter",
  },
  {
    id: "af-brand",
    path: "/af/brand",
    locale: "af",
    group: "Identiteit",
    title: "Die Handelsmerkregister",
    excerpt: "Woordmerk, skildembleem, kleurkodes, drukpakket en monsters.",
    keywords: "handelsmerk logo",
  },
  {
    id: "af-apply",
    path: "/af/apply",
    locale: "af",
    group: "Kantoor",
    title: "Doen Navraag oor Oryx Praktyk en Navorsing",
    excerpt: "Stel 'n e-pos aan info@oryxinstitute.org op.",
    keywords: "navraag vorm e-pos",
  },
  {
    id: "af-portal",
    path: "/af/portal",
    locale: "af",
    group: "Instituut",
    title: "Studenteportaal (Binnekort)",
    excerpt: "Toegewyde werkspasie vir ingeskrewe studente, kohortroosters en rekords, tans in ontwikkeling.",
    keywords: "studenteportaal aanmelding login binnekort rekords",
  },
  {
    id: "af-careers",
    path: "/af/careers",
    locale: "af",
    group: "Kantoor",
    title: "Loopbane by Oryx",
    excerpt: "Geen vakatures is oop nie.",
    keywords: "loopbane vakatures",
  },
  {
    id: "af-institutions",
    path: "/af/institutions",
    locale: "af",
    group: "Verwysing",
    title: "Namibiese onderwysroetes",
    excerpt: "Onafhanklike gids tot UNAM, NUST, IUM, NIMT en NBS.",
    keywords: "instellings unam nust ium nimt nbs",
  },
  {
    id: "af-thanks",
    path: "/af/thanks",
    locale: "af",
    group: "Erkenning",
    title: "'n Openbare dankie",
    excerpt: "Dankie dat julle die grond bou.",
    keywords: "dankie erkenning",
  },
  {
    id: "af-announcements",
    path: "/af/announcements",
    locale: "af",
    group: "Aankondigings",
    title: "Aankondigings en Sprekers",
    excerpt: "Bevestigde institusionele kennisgewings, sprekers en praktyknotas.",
    keywords: "aankondigings sprekers kennisgewings",
  },
  {
    id: "af-blog",
    path: "/af/blog",
    locale: "af",
    group: "Blog",
    title: "Notas uit die praktyk",
    excerpt: "Gepubliseerde notas oor huidige werk en ondernemings.",
    keywords: "blog notas",
  },
  {
    id: "af-blog-spa",
    path: "/af/blog/corner-spa",
    locale: "af",
    group: "Blog",
    title: "Corner Spa, Oryx se eerste bedrywige onderneming",
    excerpt: "Dienslys, pryse in Namibiese dollar en WhatsApp-bespreking.",
    keywords: "corner spa pryse",
  },
  {
    id: "af-contact",
    path: "/af/contact",
    locale: "af",
    group: "Kantoor",
    title: "Kontak en Skakels",
    excerpt: "Bel, WhatsApp of skryf aan die Oryx-kantoor.",
    keywords: "kontak telefoon whatsapp",
  },
  {
    id: "af-links",
    path: "/af/links",
    locale: "af",
    group: "Gids",
    title: "Oryx Skakels",
    excerpt: "Amptelike kontakroetes, QR-kode en sosiale kanale.",
    keywords: "skakels qr",
  },
  {
    id: "af-faq",
    path: "/af/faq",
    locale: "af",
    group: "Vrae",
    title: "Vrae en antwoorde",
    excerpt: "Antwoorde op algemene vrae aan die Oryx-kantoor.",
    keywords: "vrae antwoorde",
  },
  {
    id: "af-privacy",
    path: "/af/legal/privacy",
    locale: "af",
    group: "Regs",
    title: "Privaatheidsbeleid",
    excerpt: "Hoe die webwerf navrae en persoonlike inligting hanteer.",
    keywords: "privaatheid",
  },
  {
    id: "af-terms",
    path: "/af/legal/terms",
    locale: "af",
    group: "Regs",
    title: "Diensvoorwaardes",
    excerpt: "Gebruiksvoorwaardes, prysbepaling, intellektuele eiendom en Namibiese reg.",
    keywords: "voorwaardes regs",
  },
  {
    id: "af-cookies",
    path: "/af/legal/cookies",
    locale: "af",
    group: "Regs",
    title: "Koekiebeleid",
    excerpt: "Noodsaaklike blaaierberging vir tema- en toestemmingskeuses.",
    keywords: "koekies privaatheid instellings",
  },
  {
    id: "af-refund",
    path: "/af/legal/refund-policy",
    locale: "af",
    group: "Regs",
    title: "Terugbetalings- en Kansellasiebeleid",
    excerpt: "Kansellasievensters, pro-rata opdragte en EFT-terugbetalingstydlyne.",
    keywords: "terugbetaling kansellasie beleid geskille",
  },
  {
    id: "en-accessibility",
    path: "/legal/accessibility",
    locale: "en",
    group: "Legal",
    title: "Accessibility Statement",
    excerpt: "WCAG 2.2 AA standards, keyboard navigation, contrast checks and feedback contact.",
    keywords: "accessibility wcag statement screen reader contrast",
  },
  {
    id: "af-accessibility",
    path: "/af/legal/accessibility",
    locale: "af",
    group: "Regs",
    title: "Toeganklikheidsverklaring",
    excerpt: "WCAG 2.2 AA-verbintenis, sleutelbordnavigasie en kontak vir toeganklikheid.",
    keywords: "toeganklikheid wcag verklaring",
  },
];
