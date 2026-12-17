"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { SafeImage } from "../components/SafeImage";
import { PartnerStrip } from "../components/PartnerStrip";
import { HorizontalStoryReel } from "../components/HorizontalStoryReel";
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

  // Automatic background crossfade carousel respecting reduced motion and pause controls
  useEffect(() => {
    if (heroPaused || heroControlsInteracting) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [heroPaused, heroControlsInteracting]);

  const ledeStatement = af
    ? "Oryx bou aan 'n politegniese instituut vir Namibië en werk aan NTA-registrasie. Geakkrediteerde kursusse bly stil tot formele goedkeuring; die openbare register teken elke mylpaal met sy datum aan."
    : "Oryx is building a polytechnic for Namibia and working toward NTA registration. Accredited courses stay paused until formal approval; the public register logs every milestone with its date.";

  const ledeWords = ledeStatement.split(/\s+/);

  const strandSlices = af
    ? [
        {
          title: "Navorsing",
          summary:
            "Veldwerknotas met direkte Namibiese bronne oor arbeid, heffings en markvraag.",
          cta: "Lees navorsingsnotas",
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
      {/* Hero, full-bleed background fade carousel */}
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

                {/* Minimal background slide dots + pause toggle */}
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

      {/* Public status summary, scrubbing word reveal */}
      <section className="on-paper section">
        <div className="shell grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="lede measure" data-scrub-text>
            {ledeWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="scrub-word">
                {word}{" "}
              </span>
            ))}
          </p>
          <div className="flex flex-col sm:items-end gap-3" data-reveal>
            <AppLink href={`${prefix}/about`} className="btn--quiet">
              <span>{af ? "Lees hoe Oryx werk" : "Read how Oryx works"}</span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
            </AppLink>
          </div>
        </div>
      </section>

      {/* How the institute works, inline typography image and expandable slices */}
      <section
        id="how-it-works"
        data-chapter={af ? "Hoe dit werk" : "How it works"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-10">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
            <h2 className="h-section max-w-4xl" data-reveal>
              {af ? "Vier dele " : "Four parts "}
              <span className="inline-type-badge" aria-hidden="true">
                <SafeImage
                  src={STORY_MEDIA.desertLodgeMonograph}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </span>
              {af
                ? " wat in een instituut saamwerk."
                : " working inside one institution."}
            </h2>
            <p className="measure-sm text-[var(--ink)]" data-reveal>
              {af
                ? "Gepubliseerde navorsingsnotas, betaalde eienaarsadvies, 'n diensvloer in Windhoek en 'n gedateerde kennisgewingregister hou elke aanspraak by werklike kliënte en direkte bronne."
                : "Published research notes, paid owner counsel, a Windhoek service floor and a dated notice ledger keep every claim grounded in real customers and primary sources."}
            </p>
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

      {/* What runs today, 12-column dense grid */}
      <section
        id="what-runs"
        data-chapter={af ? "Wat nou werk" : "Available today"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10">
          <div className="max-w-3xl" data-reveal>
            <h2 className="h-section">
              {af ? "Beskikbare werk vandag." : "Available work today."}
            </h2>
            <p className="mt-4 measure text-[var(--ink)]">
              {af
                ? "Bespreek een-tot-een besigheidsadvies of versoek Namibiese marknavorsing vandag nog. Formele beroepskursusse open eers nadat NTA-registrasie bevestig is."
                : "Book one-on-one business counselling or commission Namibian market research right now. Formal vocational courses open only after NTA registration is confirmed."}
            </p>
          </div>

          <div className="bento-dense">
            {/* Row 1, Span 7: Interactive Scope Selector */}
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

              <div className="pt-1 flex flex-wrap items-center gap-5">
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

            {/* Row 1, Span 5: Owner's Desk Visual Aperture Plate */}
            <div className="plate lg:col-span-5 min-h-[21rem]">
              <SafeImage
                src={STORY_MEDIA.servicemanTubesCompass}
                alt={
                  af
                    ? "Vintage tegnikus wat vakuumbuise toets langs 'n argitektuurboogtekening, koperkompas en geskeurde terracotta-papier"
                    : "Vintage uniformed serviceman calibrating vacuum tubes beside a sandstone arch elevation, brass compass and torn terracotta paper"
                }
                className="w-full h-full object-cover"
              />
              <div className="img-aperture" aria-hidden="true" />
              <div className="img-aperture-glass">
                <p className="font-serif text-xl text-white">
                  {af ? "Die Eienaar se Lessenaars" : "Owner's Desk"}
                </p>
                <p className="text-sm text-white/85 mt-1">
                  {af
                    ? "Een-tot-een besigheidsadvies met 'n skriftelike uitkoms."
                    : "Written decision counsel for Namibian owners on pricing, hiring and setup."}
                </p>
              </div>
            </div>

            {/* Row 2, Span 5: Market R&D Material Specimen Plate */}
            <div className="plate lg:col-span-5 min-h-[20rem]">
              <SafeImage
                src={STORY_MEDIA.intelligenceComputeCollage}
                alt={
                  af
                    ? "Meganisme-bloudrukke, witlyn-oriksdiagram op liniertpapier en 'n hoofrekenaar-bedienerrak collage"
                    : "Mechanical gear blueprints, white-line oryx sketch on ruled paper and a mainframe server rack collage"
                }
                className="w-full h-full object-cover"
              />
              <div className="img-aperture" aria-hidden="true" />
              <div className="img-aperture-glass">
                <p className="font-serif text-xl text-white">
                  {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
                </p>
                <p className="text-sm text-white/85 mt-1">
                  {af
                    ? "Uitvoerbaarheid, groottebepaling en mededingerlesings op Namibiese grond."
                    : "Primary demand sizing, competitor reads and feasibility studies across Namibia."}
                </p>
              </div>
            </div>

            {/* Row 2, Span 7: Corner Spa venture and announcements card */}
            <div className="liquid-glass tone-card--terracotta lg:col-span-7 p-7 md:p-9 flex flex-col justify-between gap-6">
              <div className="grid gap-3">
                <h3 className="h-sub">
                  {af
                    ? "Voltooide onderneming en openbare kennisgewings"
                    : "Completed venture project and public notices"}
                </h3>
                <p className="text-[var(--ink)] measure leading-relaxed">
                  {af
                    ? "Die Corner Spa-projek in Windhoek is nou voltooi; Oryx Instituut verlaat die projek en staak sy werk daar. Institusionele kennisgewings en toekomstige sprekers verskyn op die aankondigingsblad."
                    : "The Corner Spa project in Windhoek is now complete; Oryx Institute is exiting the project and discontinuing its work there. Institutional notices and upcoming talk dates publish directly to Announcements."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <AppLink href={`${prefix}/ventures`} className="btn">
                  {af ? "Sien ondernemingsrekord" : "See venture record"}
                </AppLink>
                <AppLink href={`${prefix}/announcements`} className="btn btn--outline">
                  {af ? "Bekyk kennisgewings en sprekers" : "View notices and speakers"}
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice full-bleed peak plate: serene ultra-minimalist lone wild Oryx */}
      <section
        id="practice-peak"
        data-chapter={af ? "Praktyk" : "Practice"}
        className="divider divider--oryx divider--full peak"
      >
        <div className="peak-media">
          <SafeImage
            src={STORY_MEDIA.oryxMinimalHorizon}
            alt={
              af
                ? "Ultra-minimalistiese foto van 'n enkele wilde Namibiese oriks op goue gruisvlaktes onder 'n oop roomkleurige oggendlug"
                : "Ultra-minimalist photograph of a lone wild Namibian oryx standing calmly on warm gravel plains beneath a wide clear morning sky"
            }
            className="w-full h-full object-cover"
            sizes="100vw"
          />
          <div className="img-aperture" aria-hidden="true" />
        </div>
        <div className="peak-scrim">
          <h2 className="h-section">{af ? "Praktyk." : "Practice."}</h2>
          <p className="peak-line">
            {af
              ? "Elke opdrag begin met 'n duidelike omvang en eindig op papier met bruikbare volgende stappe."
              : "Every client engagement starts with an agreed brief and ends on paper with actionable next steps."}
          </p>
        </div>
      </section>

      {/* Pinned Horizontal Story Showcase powered by GSAP ScrollTrigger + containerAnimation */}
      <HorizontalStoryReel />

      {/* Research runs from day one */}
      <section
        id="research-day-one"
        data-chapter={af ? "Navorsing" : "Research"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 items-center">
          <figure className="plate aspect-[4/5]">
            <SafeImage
              src={STORY_MEDIA.crtMonolithMonograph}
              alt={
                af
                  ? "1970's-rekenaar en ponskaartstrook teen rooi Namibduine en 'n uitgekerfde klipmonoliet met oker- en blouskywe"
                  : "1970s desktop microcomputer and punched card strip beside torn red Namib dunes and a carved stone monolith stamped in sage"
              }
              className="w-full h-full object-cover"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>

          <div className="grid gap-7" data-reveal>
            <h2 className="h-section">
              {af ? "Navorsing begin by direkte bronne." : "Research starts with primary sources."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Elke syfer op hierdie webwerf wys na sy onderliggende bron of verskyn nie."
                : "Every figure on this site links to its underlying data or stays off the page."}
            </p>

            <div className="panel tone-card--sage p-7 md:p-9 grid gap-4">
              <h3 className="h-sub">
                {af
                  ? "Toets gereedskap onder werklike vraag"
                  : "Testing tools under paying demand"}
              </h3>
              <p className="measure-sm text-[var(--ink)]">
                {af
                  ? "In Navorsingsnota 4 ondersoek Oryx of prysbepaling, bedrywighede en opleidingstaak gereed is wanneer werklike kliënte vir die diens betaal."
                  : "In Research Note 4, Oryx checks whether pricing, operations and training tools hold up when real customers pay for the service."}
              </p>
              <div className="pt-2">
                <AppLink
                  href={`${prefix}/research#notes`}
                  className="btn--quiet"
                >
                  <span>
                    {af
                      ? "Lees Navorsingsnotas 1 tot 4"
                      : "Read Research Notes 1 to 4"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
              </div>
            </div>

            <p className="lede">
              {af
                ? "Navorsing begin op die grond voordat 'n kampus open."
                : "Research starts on the ground before a campus opens."}
            </p>
          </div>
        </div>
      </section>

      {/* Small companies, real customers */}
      <section
        id="corner-spa-venture"
        data-chapter={af ? "Ondernemings" : "Ventures"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 items-center">
          <div className="grid gap-6 lg:order-1 order-2" data-reveal>
            <h2 className="h-section">
              {af
                ? "Werklike kliënte toets die model."
                : "Real customers test the model."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Eerder as om slegs teorie op papier aan te bied, bedryf Oryx klein ondernemings om prysbepaling, personeel en diensgehalte eerstehands te leer ken. Elke onderneming kom met sy datum in die register."
                : "Rather than teaching theory on paper alone, Oryx operates small businesses to learn pricing, staffing and service quality firsthand. Each venture enters the public register with its date."}
            </p>

            <div className="panel tone-card--ochre p-7 grid gap-3">
              <h3 className="h-sub">
                {af ? "Corner Spa (Voltooide projek)" : "Corner Spa (Completed project)"}
              </h3>
              <p className="text-[var(--ink)]">
                {af
                  ? "Die Corner Spa-projek in Windhoek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar, terwyl die aangetekende pryse- en diensrekord in die argief bly."
                  : "The Corner Spa project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there, keeping the documented pricing record on archive."}
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <AppLink href={`${prefix}/ventures`} className="btn--quiet">
                  <span>
                    {af ? "Lees die Corner Spa-rekord" : "Read the Corner Spa record"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
                <AppLink
                  href={`${prefix}/blog/corner-spa`}
                  className="link-type text-sm font-medium self-center"
                >
                  {af ? "Sien argiefnota en pryse" : "View archive note and prices"}
                </AppLink>
              </div>
            </div>
          </div>

          <figure className="plate aspect-[4/3]">
            <SafeImage
              src={STORY_MEDIA.oryxVenturesSpace}
              alt={
                af
                  ? "Ultra-minimalistiese Corner Spa-hoek met klipwasbak, netjies gevoude wit handdoeke en een amberbottel in warm oggendlig"
                  : "Clean minimalist Corner Spa interior featuring a stone washbasin, stacked cream towels and an amber bottle in morning sunlight"
              }
              className="w-full h-full object-cover"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
        </div>
      </section>

      {/* The register */}
      <section
        id="the-register"
        data-chapter={af ? "Die register" : "The register"}
        className="on-paper-2 section-lg"
      >
        <div className="shell">
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
            data-reveal
          >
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

          <div className="mt-8" data-reveal>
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

      {/* Operating & technology partners */}
      <section
        id="collaborations"
        data-chapter={af ? "Vennote" : "Partners"}
        className="on-paper section-lg"
      >
        <div className="shell">
          <PartnerStrip />
        </div>
      </section>

      {/* One email starts it */}
      <section
        id="office-contact"
        data-chapter={af ? "Kontak" : "Contact"}
        className="on-paper-2 section-lg"
      >
        <div className="shell">
          <div
            className="glass-panel p-8 sm:p-12 lg:p-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
            data-reveal
          >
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
            <div className="flex flex-wrap gap-4 shrink-0">
              <a href={`mailto:${OFFICE_CONTACT.email}`} className="btn">
                {af ? "Skryf aan die kantoor" : "Write to the office"}
              </a>
              <AppLink href={`${prefix}/apply`} className="btn btn--outline">
                {af ? "Stel nou 'n navraag op" : "Draft an enquiry now"}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
