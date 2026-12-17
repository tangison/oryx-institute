"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { SafeImage } from "../components/SafeImage";
import { PartnerStrip } from "../components/PartnerStrip";
import { OFFICE_CONTACT, REGISTER_ENTRIES } from "../data/site";
import { HERO_SLIDES, STORY_MEDIA } from "../lib/media";

type DeskKey = "owners-desk" | "market-rd";

export function HomePage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const register = REGISTER_ENTRIES[locale];

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroControlsInteracting, setHeroControlsInteracting] = useState(false);
  const [visitedSlides, setVisitedSlides] = useState<number[]>([0, 1]);
  const [selectedDesk, setSelectedDesk] = useState<DeskKey>("owners-desk");
  const [activeSliceIndex, setActiveSliceIndex] = useState(0);

  const heroTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const deskTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const nextIdx = (heroIndex + 1) % HERO_SLIDES.length;
    setVisitedSlides((prev) => {
      if (prev.includes(heroIndex) && prev.includes(nextIdx)) return prev;
      const merged = new Set(prev);
      merged.add(heroIndex);
      merged.add(nextIdx);
      return Array.from(merged);
    });
  }, [heroIndex]);

  useEffect(() => {
    if (heroPaused || heroControlsInteracting) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [heroPaused, heroControlsInteracting]);

  const ledeStatement = af
    ? "Oryx bou aan 'n politegniese instituut vir Namibië en werk aan NTA-registrasie. Geakkrediteerde kursusse bly stil tot formele goedkeuring; elke mylpaal verskyn in die openbare register."
    : "Oryx is building a polytechnic for Namibia and working toward NTA registration. Accredited courses stay paused until formal approval; every milestone enters the public register with its date.";

  const strandSlices = af
    ? [
        {
          title: "Navorsing",
          summary:
            "Veldwerknotas met direkte Namibiese bronne oor arbeid, heffings en markvraag.",
          cta: "Lees Navorsingsnotas 1 tot 4",
          href: `${prefix}/research`,
          image: STORY_MEDIA.studentMarketFieldwork,
          alt: "Twee jong Namibiese studentenavorsers met knipborde wat 'n plaaslike winkeleienaar in Windhoek ondervra op geskeurde seruleum- en ruitjespapier",
        },
        {
          title: "Praktyk",
          summary:
            "Een-tot-een besigheidsadvies en markstudies wat met skriftelike besluite eindig.",
          cta: "Sien praktykopsies",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.oryxPracticeDesk,
          alt: "Skoon argitektoniese studiolessenaar met 'n oop notaboek voor die sonverligte Namibiese berge",
        },
        {
          title: "Ondernemings",
          summary:
            "Corner Spa in Windhoek se voltooide ondernemingstudie; Oryx verlaat die projek nou en staak werk daar.",
          cta: "Sien ondernemingsrekord",
          href: `${prefix}/ventures`,
          image: STORY_MEDIA.studentVentureWorkshop,
          alt: "Twee Namibiese politegniese studente wat handgemaakte balsemhouers by 'n houtwerkbank pak met terracotta- en saliepapier",
        },
        {
          title: "Aankondigings",
          summary:
            "Bevestigde kennisgewings, sprekersgleuwe en gedateerde opdaterings in een lys.",
          cta: "Bekyk aankondigings",
          href: `${prefix}/announcements`,
          image: STORY_MEDIA.oryxInstitutePlate,
          alt: "Gegraveerde Namibiese orikskop op handgeskepte katoenpapier met gebrande oranje en diepblougroen geometriese skywe",
        },
      ]
    : [
        {
          title: "Research",
          summary:
            "Fieldwork notes backed by primary Namibian sources on labour, levies and buyer demand.",
          cta: "Read Research Notes 1 to 4",
          href: `${prefix}/research`,
          image: STORY_MEDIA.studentMarketFieldwork,
          alt: "Two Namibian student researchers holding clipboards interviewing a local shopkeeper in Windhoek beside torn cerulean paper and ochre sun disc",
        },
        {
          title: "Practice",
          summary:
            "Paid Owner's Desk counsel and Market R&D studies that deliver written decision plans.",
          cta: "See active practice options",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.oryxPracticeDesk,
          alt: "Clean sunlit architectural desk with open notebook overlooking quiet Namibian desert hills",
        },
        {
          title: "Ventures",
          summary:
            "The Corner Spa venture project in Windhoek is now complete; Oryx is exiting and discontinuing its work there.",
          cta: "See venture record",
          href: `${prefix}/ventures`,
          image: STORY_MEDIA.studentVentureWorkshop,
          alt: "Two young Namibian students packing handmade botanical jars at a sunlit workshop bench framed with torn terracotta paper and sage disc",
        },
        {
          title: "Announcements",
          summary:
            "Verified regulatory notices, practice updates and upcoming public speaker schedules.",
          cta: "View all public notices",
          href: `${prefix}/announcements`,
          image: STORY_MEDIA.oryxInstitutePlate,
          alt: "Engraved Namibian oryx bust printed on deckle cotton paper beneath burnt orange and deep teal interlocking geometric discs",
        },
      ];

  const deskDetails: Record<
    DeskKey,
    {
      name: string;
      division: string;
      deliverable: string;
      scope: string;
      questionPrompt: string;
      ctaLabel: string;
      href: string;
    }
  > = af
    ? {
        "owners-desk": {
          name: "Die Eienaar se Lessenaars",
          division: "Praktykafdeling",
          deliverable: "Skriftelike besluitrekord en duidelike volgende stap",
          scope:
            "Werk een-tot-een deur 'n besluit oor begin, registrasie, aanstelling, prysbepaling of hersiening saam met 'n Oryx-adviseur. Jy stap uit met 'n skriftelike rekord van jou besluit.",
          questionPrompt:
            "Voorbeeldnavraag: Wat moet eerste in eenheidspryse en kontantvloei reg wees voordat ons personeel aanstel?",
          ctaLabel: "Stel 'n Eienaarslessenaar-navraag op",
          href: `${prefix}/apply?interest=owners-desk`,
        },
        "market-rd": {
          name: "Marknavorsing en ontwikkeling",
          division: "Navorsingsafdeling",
          deliverable: "Brongebaseerde uitvoerbaarheids- en roete-na-mark-verslag",
          scope:
            "Kry primêre markgrootte, mededingervergelykings en 'n roete-na-mark-plan wat in Namibië getoets is voordat jy kapitaal verbind.",
          questionPrompt:
            "Voorbeeldnavraag: Regverdig bevestigde koopvraag in Windhoek of Oshana om hierdie diens nou te begin?",
          ctaLabel: "Bespreek 'n marknavorsing-opdrag",
          href: `${prefix}/apply?interest=market-rd`,
        },
      }
    : {
        "owners-desk": {
          name: "Owner's Desk",
          division: "Practice division",
          deliverable: "Written decision record and agreed next step",
          scope:
            "Work through a founding, registration, hiring, pricing or restructuring decision one-on-one with an Oryx advisor. You leave with a written record of the decision and next steps.",
          questionPrompt:
            "Example question: What must hold in unit pricing and cash timing before hiring our first employee?",
          ctaLabel: "Request Owner's Desk scope",
          href: `${prefix}/apply?interest=owners-desk`,
        },
        "market-rd": {
          name: "Market R&D",
          division: "Research division",
          deliverable: "Source-cited feasibility and route-to-market report",
          scope:
            "Commission primary market sizing, competitor benchmarks and route-to-market reads gathered across Namibia before you commit capital.",
          questionPrompt:
            "Example question: Does confirmed buyer demand in Windhoek or Oshana support launching this service line now?",
          ctaLabel: "Scope a Market R&D study",
          href: `${prefix}/apply?interest=market-rd`,
        },
      };

  const activeDesk = deskDetails[selectedDesk];

  return (
    <div>
      {/* 1. Full-Bleed Fade Hero */}
      <section className="hero">
        <div className="hero-media">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === heroIndex;
            const shouldMount = visitedSlides.includes(idx);
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`hero-slide ${isActive ? "is-active" : ""}`}
              >
                {shouldMount && (
                  <SafeImage
                    src={slide.src}
                    alt={isActive ? (af ? slide.alt.af : slide.alt.en) : ""}
                    className="w-full h-full object-cover object-center"
                    loading={idx === 0 ? "eager" : "lazy"}
                    priority={idx === 0}
                    sizes="100vw"
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-content">
          <div className="shell">
            <h1 className="hero-title max-w-5xl">
              {af ? "Oryx Instituut." : "Oryx Institute."}
            </h1>
            <div className="mt-6 grid gap-7">
              <p className="hero-sub max-w-[48ch]">
                {af
                  ? "Besigheidsadvies, Namibiese marknavorsing en bedrywige ondernemings wat reeds voor kampusopening werk."
                  : "Business counsel, Namibian market research and operating ventures built before the campus opens."}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-6">
                  <AppLink
                    href={`${prefix}/apply`}
                    className="btn btn--hero-primary"
                  >
                    {af ? "Vra omvang en fooie aan" : "Request scope and fees"}
                  </AppLink>
                  <a
                    href="#what-runs"
                    className="btn--quiet btn--quiet--ivory"
                  >
                    <span>{af ? "Sien aktiewe dienste" : "See active services"}</span>
                    <span className="arr" aria-hidden="true">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </span>
                  </a>
                </div>

                <div
                  className="flex items-center gap-3"
                  onMouseEnter={() => setHeroControlsInteracting(true)}
                  onMouseLeave={() => setHeroControlsInteracting(false)}
                  onFocusCapture={() => setHeroControlsInteracting(true)}
                  onBlurCapture={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setHeroControlsInteracting(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setHeroPaused((p) => !p)}
                    aria-pressed={heroPaused}
                    aria-label={
                      heroPaused
                        ? af
                          ? "Speel agtergrondskyfies"
                          : "Play background slides"
                        : af
                        ? "Onderbreek agtergrondskyfies"
                        : "Pause background slides"
                    }
                    className="hero-play-btn"
                  >
                    {heroPaused ? (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <div
                    className="hero-carousel-controls"
                    role="tablist"
                    aria-label={af ? "Agtergrondbeelde" : "Background slides"}
                    onKeyDown={(e) => {
                      const count = HERO_SLIDES.length;
                      let nextIdx: number | null = null;
                      if (e.key === "ArrowRight") nextIdx = (heroIndex + 1) % count;
                      else if (e.key === "ArrowLeft") nextIdx = (heroIndex - 1 + count) % count;
                      else if (e.key === "Home") nextIdx = 0;
                      else if (e.key === "End") nextIdx = count - 1;
                      if (nextIdx !== null) {
                        e.preventDefault();
                        setHeroIndex(nextIdx);
                        setHeroPaused(true);
                        heroTabRefs.current[nextIdx]?.focus();
                      }
                    }}
                  >
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        ref={(el) => {
                          heroTabRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        tabIndex={idx === heroIndex ? 0 : -1}
                        aria-selected={idx === heroIndex}
                        aria-label={af ? slide.caption.af : slide.caption.en}
                        onClick={() => {
                          setHeroIndex(idx);
                          setHeroPaused(true);
                        }}
                        className={`hero-slide-tab ${
                          idx === heroIndex ? "is-active" : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Mandate & Four Strands */}
      <section
        id="how-it-works"
        data-chapter={af ? "Hoe dit werk" : "How it works"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-10">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end border-b border-[var(--rule)] pb-9">
            <h2 className="h-section max-w-4xl">
              {af ? "Vier dele " : "Four parts "}
              <span className="inline-type-badge" aria-hidden="true">
                <SafeImage
                  src={STORY_MEDIA.desertLodgeMonograph}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </span>
              {af
                ? " in een Namibiese instituut."
                : " inside one institution."}
            </h2>
            <div className="grid gap-3">
              <p className="measure-sm text-[var(--ink)]">{ledeStatement}</p>
              <AppLink href={`${prefix}/about`} className="btn--quiet w-fit">
                <span>{af ? "Lees hoe Oryx werk" : "Read how Oryx works"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </span>
              </AppLink>
            </div>
          </div>

          <div
            className="h-accordion"
            role="region"
            aria-label={af ? "Instituutafdelings" : "Institute working strands"}
          >
            {strandSlices.map((slice, idx) => {
              const isActive = idx === activeSliceIndex;
              return (
                <div
                  key={slice.title}
                  onMouseEnter={() => setActiveSliceIndex(idx)}
                  className={`h-accordion-slice ${isActive ? "is-active" : ""}`}
                >
                  <SafeImage
                    src={slice.image}
                    alt={slice.alt}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-cover"
                  />
                  <div className="img-aperture" aria-hidden="true" />
                  <div className="relative z-10 grid gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => setActiveSliceIndex(idx)}
                      aria-expanded={isActive}
                      className="h-accordion-title"
                    >
                      {slice.title}
                    </button>
                    <p className="h-accordion-summary text-sm text-white/85 leading-relaxed max-w-[38ch]">
                      {slice.summary}
                    </p>
                    <div className="h-accordion-cta pt-1">
                      <AppLink
                        href={slice.href}
                        className="btn--quiet btn--quiet--ivory"
                      >
                        <span>{slice.cta}</span>
                        <span className="arr" aria-hidden="true">
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </span>
                      </AppLink>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Available Work Today + Completed Venture Record */}
      <section
        id="what-runs"
        data-chapter={af ? "Wat nou werk" : "Available today"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className="h-section">
                {af ? "Beskikbare werk vandag." : "Available work today."}
              </h2>
              <p className="mt-3 measure text-[var(--ink)]">
                {af
                  ? "Bespreek een-tot-een besigheidsadvies of versoek Namibiese marknavorsing vandag nog. Formele beroepskursusse open eers na NTA-registrasie."
                  : "Book one-on-one business counsel or commission Namibian market research right now. Vocational courses open only after NTA registration."}
              </p>
            </div>
            <AppLink href={`${prefix}/research#notes`} className="btn--quiet shrink-0">
              <span>
                {af ? "Lees Navorsingsnotas 1 tot 4" : "Read Research Notes 1 to 4"}
              </span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
            </AppLink>
          </div>

          <div className="bento-dense items-stretch">
            <div
              className="liquid-glass tone-card--sky lg:col-span-7 p-7 md:p-9 flex flex-col justify-between gap-6"
              role="region"
              aria-label={
                af
                  ? "Kies huidige praktyklessenaar"
                  : "Active practice scope selector"
              }
            >
              <div className="grid gap-5">
                <div
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label={af ? "Beskikbare werk" : "Available engagements"}
                  onKeyDown={(e) => {
                    const keys: DeskKey[] = ["owners-desk", "market-rd"];
                    const cur = keys.indexOf(selectedDesk);
                    let nextIdx: number | null = null;
                    if (e.key === "ArrowRight") nextIdx = (cur + 1) % keys.length;
                    else if (e.key === "ArrowLeft") nextIdx = (cur - 1 + keys.length) % keys.length;
                    else if (e.key === "Home") nextIdx = 0;
                    else if (e.key === "End") nextIdx = keys.length - 1;
                    if (nextIdx !== null) {
                      e.preventDefault();
                      setSelectedDesk(keys[nextIdx]);
                      deskTabRefs.current[nextIdx]?.focus();
                    }
                  }}
                >
                  <button
                    ref={(el) => {
                      deskTabRefs.current[0] = el;
                    }}
                    id="tab-owners-desk"
                    type="button"
                    role="tab"
                    tabIndex={selectedDesk === "owners-desk" ? 0 : -1}
                    aria-controls="desk-tabpanel"
                    aria-selected={selectedDesk === "owners-desk"}
                    onClick={() => setSelectedDesk("owners-desk")}
                    className={
                      selectedDesk === "owners-desk"
                        ? "btn btn--sm"
                        : "btn btn--outline btn--sm"
                    }
                  >
                    {af ? "Die Eienaar se Lessenaars" : "Owner's Desk"}
                  </button>
                  <button
                    ref={(el) => {
                      deskTabRefs.current[1] = el;
                    }}
                    id="tab-market-rd"
                    type="button"
                    role="tab"
                    tabIndex={selectedDesk === "market-rd" ? 0 : -1}
                    aria-controls="desk-tabpanel"
                    aria-selected={selectedDesk === "market-rd"}
                    onClick={() => setSelectedDesk("market-rd")}
                    className={
                      selectedDesk === "market-rd"
                        ? "btn btn--sm"
                        : "btn btn--outline btn--sm"
                    }
                  >
                    {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
                  </button>
                </div>

                <div
                  id="desk-tabpanel"
                  role="tabpanel"
                  aria-labelledby={`tab-${selectedDesk}`}
                  className="grid gap-2.5"
                >
                  <h3 className="h-sub">{activeDesk.name}</h3>
                  <p className="text-[var(--ink)] text-sm md:text-base">
                    {activeDesk.scope}
                  </p>
                  <p className="meta">
                    {activeDesk.division}. {activeDesk.deliverable}
                  </p>
                  <p className="text-sm text-[var(--terracotta-ink)] pt-1">
                    {activeDesk.questionPrompt}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--rule)] flex flex-wrap items-center gap-5">
                <AppLink href={activeDesk.href} className="btn">
                  {activeDesk.ctaLabel}
                </AppLink>
                <AppLink href={`${prefix}/practice`} className="btn--quiet">
                  <span>
                    {af ? "Sien volle praktykomvang" : "See full practice scope"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-5 grid gap-5 content-start">
              <figure className="plate aspect-[2/1]">
                <SafeImage
                  src={STORY_MEDIA.oryxVenturesSpace}
                  alt={
                    af
                      ? "Skoon Corner Spa-interieur met klipwasbak en gevoude wit handdoeke in Windhoek"
                      : "Clean minimalist Corner Spa interior featuring stone washbasin and folded cream towels in Windhoek"
                  }
                  className="w-full h-full object-cover"
                />
                <div className="img-aperture" aria-hidden="true" />
              </figure>

              <div className="panel tone-card--ochre p-6 md:p-7 grid gap-3">
                <h3 className="h-sub">
                  {af
                    ? "Corner Spa (Voltooide projek)"
                    : "Corner Spa (Completed project)"}
                </h3>
                <p className="text-sm md:text-base text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Die Corner Spa-projek in Windhoek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar; aangetekende pryse bly in die argief."
                    : "The Corner Spa project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there; documented pricing remains on archive."}
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <AppLink href={`${prefix}/ventures`} className="btn btn--sm">
                    {af ? "Sien ondernemingsrekord" : "See venture record"}
                  </AppLink>
                  <AppLink
                    href={`${prefix}/blog/corner-spa`}
                    className="link-type text-sm font-medium"
                  >
                    {af ? "Argiefnota en pryse" : "Archive note and prices"}
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Public Register */}
      <section
        id="the-register"
        data-chapter={af ? "Die register" : "The register"}
        className="on-paper-2 section-lg"
      >
        <div className="shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-9">
            <h2 className="h-section">
              {af ? "Die register." : "The register."}
            </h2>
            <p className="meta">
              {af
                ? "Elke institusionele mylpaal, aangeteken op sy bevestigingsdatum."
                : "Every institutional milestone, logged on its confirmation date."}
            </p>
          </div>

          <div className="ledger">
            {register.map((entry) => (
              <div key={entry.date + entry.text} className="ledger-row">
                <p className="ledger-date">{entry.date}</p>
                <p className="text-[var(--ink)] measure">{entry.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <AppLink href={`${prefix}/register`} className="btn--quiet">
              <span>
                {af ? "Lees alle gedateerde inskrywings" : "Read all dated entries"}
              </span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      {/* 5. Office Brief & Technology Partner */}
      <section
        id="office-contact"
        data-chapter={af ? "Kontak & vennote" : "Contact & partners"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch">
          <div className="glass-panel p-7 sm:p-10 flex flex-col justify-between gap-7">
            <div className="grid gap-4">
              <h2 className="h-section">
                {af ? "Begin met jou navraag." : "Start with your brief."}
              </h2>
              <p className="body-lg measure text-[var(--ink)]">
                {af
                  ? "Skryf aan die Oryx-kantoor oor die besluit, markvraag of vennootskap op jou lessenaar. Ons antwoord direk met beskikbaarheid, omvang en fooie."
                  : "Write to the Oryx office with the decision, market question or partnership on your desk. Our office replies directly with availability, scope and fees."}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={`mailto:${OFFICE_CONTACT.email}`} className="btn">
                {af ? "Skryf aan die kantoor" : "Write to the office"}
              </a>
              <AppLink href={`${prefix}/apply`} className="btn btn--outline">
                {af ? "Stel nou 'n navraag op" : "Draft an enquiry now"}
              </AppLink>
            </div>
          </div>

          <PartnerStrip cardOnly />
        </div>
      </section>
    </div>
  );
}
