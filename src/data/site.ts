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

export interface ResearchNote {
  id: string;
  number: string;
  year: string;
  title: string;
  lede: string;
  paragraphs: string[];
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
  { label: "Instagram", href: "https://instagram.com/oryx_institute" },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@oryx.institute?_r=1&_t=ZS-9BoGG4NGL1I",
  },
  { label: "Facebook", href: "https://facebook.com/oryxinstitute" },
  { label: "YouTube", href: "https://youtube.com/@oryx_institute" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/oryx-polytechnic-institute/",
  },
  { label: "X", href: "https://x.com/oryx_institute?s=11" },
  {
    label: "Threads",
    href: "https://www.threads.com/@oryx_institute?igshid=NTc4MTIwNjQ2YQ==",
  },
  { label: "Pinterest", href: "https://pin.it/34CkR2oOi" },
];

export const OFFICE_CONTACT = {
  email: "info@oryxinstitute.org",
  phoneDisplay: "083 676 4338",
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
  ],
  af: [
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
      title: "Corner Spa operating venture note published",
      summary:
        "Full service menu, Namibian dollar pricing and booking counter documentation for Corner Spa, Oryx's first operating venture with Mendozer Investments in Windhoek.",
      ctaLabel: "Read Corner Spa note",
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
      title: "Corner Spa-bedryfsnota gepubliseer",
      summary:
        "Volledige dienslys, pryse in Namibiese dollar en besprekingsinligting vir Corner Spa, Oryx se eerste bedrywige onderneming saam met Mendozer Investments in Windhoek.",
      ctaLabel: "Lees Corner Spa-nota",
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
  },
  {
    id: "note-4",
    number: "Research Note 4",
    year: "2026",
    title: "Why ventures test work",
    lede: "A venture can test whether a service meets real conditions.",
    paragraphs: [
      "A business venture tests whether a service, product or process meets actual customer demand.",
      "Customer response shows whether a service holds up in practice. Corner Spa is Oryx's active operating venture. Other initiatives stay planned until confirmed in writing.",
      "Tools and analysis must withstand everyday customer use. A venture tests that work without presenting itself as a qualification.",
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
        "Oryx operates across Namibia. No physical address, public visiting instructions or opening hours are published.",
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
        "Oryx names working relationships only where the work is public. Tangison Technologies provides identity, technology and learning-platform services. Corner Spa operates with Mendozer Investments. Neither relationship is an accreditation or regulatory endorsement.",
    },
    {
      question: "What is a venture?",
      answer:
        "A venture is an operating company Oryx runs to understand a sector through real service and real customers. Each venture is marked as planned or operating.",
    },
    {
      question: "What is Corner Spa?",
      answer:
        "Corner Spa is Oryx's first operating venture, run with Mendozer Investments in Windhoek. Booking and service details stay on the Corner Spa site.",
    },
    {
      question: "Where are future learning sites planned?",
      answer:
        "Oryx identifies the Untag Guest House location recorded by the Visit Namibia directory in Omatando Village on the Okatana-Onamutyi Road in Oshana. Oryx treats it as a planned future hospitality site. The site is not open. Oryx does not offer courses, enrolment, qualifications or accredited programmes there. Ongwediva is also a planned initiative and is not an open campus.",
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
        "Oryx werk regoor Namibië. Geen fisiese adres, openbare besoekinligting of openingstye word gepubliseer nie.",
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
        "Oryx noem werksverhoudings slegs waar die werk openbaar is. Tangison Technologies verskaf identiteit-, tegnologie- en leerplatformdienste. Corner Spa werk met Mendozer Investments. Geen verhouding is 'n akkreditasie- of regulatoriese onderskrywing nie.",
    },
    {
      question: "Wat is 'n onderneming?",
      answer:
        "'n Onderneming is 'n bedryfsmaatskappy waarmee Oryx 'n sektor deur werklike diens en werklike kliënte verstaan. Elke onderneming word eerlik as 'n konsep of bedrywige werk gestel.",
    },
    {
      question: "Wat is Corner Spa?",
      answer:
        "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments in Windhoek bedryf. Besprekings- en diensbesonderhede bly op die spa se eie webwerf.",
    },
    {
      question: "Waar word toekomstige leerterreine beplan?",
      answer:
        "Oryx identifiseer die Untag Guest House-ligging wat in die Visit Namibia-gids aangeteken is. Die gids plaas dit in Omatando Village aan die Okatana-Onamutyi-pad in Oshana. Oryx behandel dit as 'n beplande toekomstige terrein met 'n gasvryheidsfokus. Die terrein is nie oop nie. Gasvryheid, toerbegeleiding, veiligheid en administrasie is slegs moontlike toekomstige areas. Oryx bied geen kursusse, inskrywings, kwalifikasies of geakkrediteerde programme daar aan nie. Ongwediva is 'n toekomstige inisiatief. Dit word beplan, is nie oop nie en word nie as 'n openbare kampus aangebied nie.",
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
    role: "Wordmark letters, body text, dark grounds",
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
    hex: "#F4EEE4",
    role: "The default page ground, paper",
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
    role: "Image palette and colour bands only, never UI or the logo",
    glyph: "Aa",
    chipClass: "swatch-chip--terracotta",
  },
  {
    name: "Sand",
    hex: "#D8C6A8",
    role: "The Corner Spa section palette",
    glyph: "Aa",
    chipClass: "swatch-chip--sand",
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
    name: "Letterhead template, A4 SVG",
    note: "Ready-to-use A4 official letterhead with wordmark clearspace, right shield emblem, and Windhoek legal footer.",
    meta: "SVG letterhead template",
    href: "/brand/oryx-letterhead-template.svg",
    previewSrc: "/brand/oryx-letterhead-template.svg",
    dark: false,
    tall: true,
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
    src: "/images/oryx/oryx-specimen-seal.webp",
    alt: "Deep maroon Oryx horn wax seal closing an ivory cotton archival dossier on travertine stone",
    caption: "Wax seal specimen",
    terracotta: false,
  },
  {
    src: "/images/oryx/oryx-research-mineral.webp",
    alt: "Basalt core specimen and brushed brass prism balanced on pale limestone",
    caption: "Field specimen",
    terracotta: false,
  },
  {
    src: "/images/oryx/oryx-specimen-monograph.webp",
    alt: "Cloth-bound linen Oryx monograph embossed with the horn mark on muted terracotta",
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
      title: "Who we are",
      paragraphs: [
        "This website is operated by Oryx Polytechnic Institute. For a privacy question, write to info@oryxinstitute.org.",
      ],
    },
    {
      title: "What we receive",
      paragraphs: [
        "The enquiry composer stores nothing on this site. When you send, your own mail client opens a message to the office. From then on, it exists only in the conversation you started. If you write by email, we receive only what you choose to give, including your name, contact details, field of interest and the content of your message.",
        "If Oryx opens a future recruitment campaign, its form may open a draft in your own mail client addressed to vacancies@oryxinstitute.org. The website does not receive the form. Once you send the email, the recruitment team receives your name, contact details, CV and anything else you include.",
      ],
    },
    {
      title: "Why we use it",
      paragraphs: [
        "We use your information to read and answer your enquiry, arrange what follows and keep records where that is required. When recruitment is open, we use application information to consider role fit, administer the process and communicate with you. We do not sell, rent or trade personal information. The Oryx website runs no advertising or third-party tracking on its own pages.",
        "The Corner Spa counter is a separate service served by Mendozer at spa.mendozer.com. It loads only when you choose to open it. Once opened, that service applies its own information handling.",
      ],
    },
    {
      title: "Who sees it",
      paragraphs: [
        "Nobody outside the office that needs to handle your enquiry, unless you ask us to or the law requires it. When recruitment is open, people who handle the relevant role and selection process review your application. The site sets no advertising cookies and builds no profiles.",
      ],
    },
    {
      title: "How long it stays",
      paragraphs: [
        "Enquiries are kept for the life of the conversation and for any record-keeping period required afterwards. Messages that lead nowhere are deleted once the exchange has run its course.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You may ask what personal information we hold, ask us to correct it, or ask us to delete it where no obligation requires us to keep it. Write to the office; a reasonable request will be acted on.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "We limit access to the people who need the information and use systems we control. No storage is perfectly secure; your information is treated with care.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "If this policy changes, the current version is published on this page. It applies from publication.",
      ],
    },
  ],
  af: [
    {
      title: "Wie ons is",
      paragraphs: [
        "Hierdie webwerf word deur Oryx Polytechnic Institute bedryf. Vir 'n privaatheidsvraag, skryf aan info@oryxinstitute.org.",
      ],
    },
    {
      title: "Wat ons ontvang",
      paragraphs: [
        "Die navraagsamesteller stoor niks op hierdie webwerf nie. Wanneer jy stuur, maak jou eie e-posprogram 'n boodskap aan die kantoor oop. Van toe af bestaan dit slegs in die gesprek wat jy begin het. As jy per e-pos skryf, ontvang ons slegs wat jy kies om te gee, soos jou naam, kontakbesonderhede, belangstellingsveld en die inhoud van jou boodskap.",
      ],
    },
    {
      title: "Waarom ons dit gebruik",
      paragraphs: [
        "Ons gebruik jou inligting om jou navraag te lees en te beantwoord, te reël wat volg en rekords te hou waar dit vereis word. Ons verkoop, verhuur of verhandel nie persoonlike inligting nie. Die Oryx-webwerf gebruik geen advertensies of derdeparty-opsporing op sy eie bladsye nie.",
      ],
    },
    {
      title: "Wie dit sien",
      paragraphs: [
        "Niemand buite die kantoor wat jou navraag moet hanteer nie, tensy jy ons vra of die wet dit vereis. Die webwerf plaas geen advertensiekoekies en bou geen profiele nie.",
      ],
    },
    {
      title: "Hoe lank dit bly",
      paragraphs: [
        "Navrae word gehou vir die duur van die gesprek en vir enige rekordhoudingsperiode wat daarna vereis word.",
      ],
    },
    {
      title: "Jou regte",
      paragraphs: [
        "Jy kan vra watter persoonlike inligting ons hou, vra dat ons dit regstel, of vra dat ons dit skrap waar geen verpligting ons vereis om dit te hou nie.",
      ],
    },
    {
      title: "Sekuriteit",
      paragraphs: [
        "Ons beperk toegang tot die mense wat die inligting benodig en gebruik stelsels wat ons beheer.",
      ],
    },
    {
      title: "Veranderinge",
      paragraphs: [
        "As hierdie beleid verander, word die huidige weergawe op hierdie bladsy gepubliseer.",
      ],
    },
  ],
};

export const TERMS_SECTIONS: Record<Locale, LegalSection[]> = {
  en: [
    {
      title: "What this website does",
      paragraphs: [
        "This website introduces Oryx Institute and invites enquiries. It takes no payment, creates no account and holds no enquiry inside the site itself. The form prepares an email in your own mail client.",
      ],
    },
    {
      title: "What an enquiry means",
      paragraphs: [
        "A message asks the office to read and reply. It does not create a place, an intake, a qualification claim or an obligation on either side. The office states the current position in writing.",
      ],
    },
    {
      title: "What the page says",
      paragraphs: [
        "The site describes the institute's direction, current practice and published material as they stand. A direction is not a catalogue of offerings. Oryx is working toward NTA training-provider registration and does not claim accredited programmes, NQF credits or a public campus.",
      ],
    },
    {
      title: "The work on the page",
      paragraphs: [
        "The wordmark, shield, print material and writing belong to the institute. You may quote them with attribution and link to this site. You may not republish them as your own or imply an association with Oryx.",
      ],
    },
    {
      title: "Channels beyond this site",
      paragraphs: [
        "The site hands an enquiry to your own mail client. Once the message leaves this site, it travels under the terms of the service you chose.",
      ],
    },
    {
      title: "Liability",
      paragraphs: [
        "The site is offered as it stands. For any decision that matters, the written reply from the office is the authoritative channel.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "These terms may change as the institute grows. The current version is always the version published on this page.",
      ],
    },
  ],
  af: [
    {
      title: "Wat hierdie webwerf doen",
      paragraphs: [
        "Hierdie webwerf stel Oryx Instituut bekend en nooi navrae uit. Dit neem geen betaling nie, skep geen rekening nie en hou geen navraag binne die webwerf self nie. Die vorm berei 'n e-pos in jou eie e-posprogram voor.",
      ],
    },
    {
      title: "Wat 'n navraag beteken",
      paragraphs: [
        "'n Boodskap vra die kantoor om te lees en te antwoord. Dit skep nie 'n plek, inname, kwalifikasie-aanspraak of verpligting aan enige kant nie. Die kantoor stel die huidige posisie skriftelik.",
      ],
    },
    {
      title: "Wat die bladsy sê",
      paragraphs: [
        "Die webwerf beskryf die instituut se rigting, huidige praktyk en gepubliseerde materiaal soos dit staan. Oryx werk aan NTA-opleidingsverskafferregistrasie en beweer nie geakkrediteerde programme, NQF-krediete of 'n openbare kampus nie.",
      ],
    },
    {
      title: "Die werk op die bladsy",
      paragraphs: [
        "Die woordmerk, skild, drukmateriaal en skryfwerk behoort aan die instituut. Jy mag dit met erkenning en 'n skakel na hierdie webwerf aanhaal.",
      ],
    },
    {
      title: "Kanale buite hierdie webwerf",
      paragraphs: [
        "Die webwerf gee 'n navraag aan jou eie e-posprogram oor. Sodra die boodskap hierdie webwerf verlaat, reis dit onder die voorwaardes van die diens wat jy gekies het.",
      ],
    },
    {
      title: "Aanspreeklikheid",
      paragraphs: [
        "Die webwerf word aangebied soos dit staan. Vir enige besluit wat saak maak, is die skriftelike antwoord van die kantoor die gesaghebbende kanaal.",
      ],
    },
    {
      title: "Veranderinge",
      paragraphs: [
        "Hierdie voorwaardes kan verander soos die instituut groei. Die huidige weergawe is altyd die weergawe wat op hierdie bladsy gepubliseer word.",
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
    title: "Oryx Ventures and Corner Spa in Namibia",
    excerpt: "Small operating companies through which the institute learns a sector with real customers.",
    keywords: "ventures corner spa mendozer windhoek",
  },
  {
    id: "en-ventures-spa",
    path: "/ventures/corner-spa",
    locale: "en",
    group: "Ventures",
    title: "Corner Spa Venture in Windhoek",
    excerpt: "Oryx's first operating venture, run with Mendozer Investments at spa.mendozer.com.",
    keywords: "corner spa mendozer booking whatsapp counter",
  },
  {
    id: "en-corner-spa",
    path: "/corner-spa",
    locale: "en",
    group: "Counter",
    title: "Corner Spa Counter",
    excerpt: "Full-screen Corner Spa counter served by Mendozer at spa.mendozer.com.",
    keywords: "corner spa counter fullscreen",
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
    excerpt: "Wordmark, shield emblem, colour codes #181713, #71111F and #F4EEE4, clearspace, print kit, specimens and voice.",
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
    excerpt: "Call or WhatsApp 083 676 4338, email info@oryxinstitute.org, and official social channels.",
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
    excerpt: "How this website and its enquiry route work.",
    keywords: "terms service legal",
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
    title: "Oryx Ondernemings en Corner Spa in Namibië",
    excerpt: "Klein maatskappye waardeur die instituut 'n sektor deur werklike kliënte leer ken.",
    keywords: "ondernemings corner spa mendozer",
  },
  {
    id: "af-ventures-spa",
    path: "/af/ventures/corner-spa",
    locale: "af",
    group: "Ondernemings",
    title: "Corner Spa-onderneming in Windhoek",
    excerpt: "Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf.",
    keywords: "corner spa mendozer",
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
    excerpt: "Hoe hierdie webwerf en die navraagroete werk.",
    keywords: "voorwaardes",
  },
];
