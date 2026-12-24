"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { SafeImage } from "../components/SafeImage";
import { PartnerStrip } from "../components/PartnerStrip";
import { REGISTER_ENTRIES } from "../data/site";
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
    ? "Oryx bou ’n politegniese instituut vir Namibië en werk aan registrasie by die Namibia Training Authority. Kursusse bly stil tot goedkeuring."
    : "Oryx is building a polytechnic for Namibia and pursuing registration with the Namibia Training Authority. Courses stay paused until approval.";

  const strandSlices = af
    ? [
        {
          title: "Navorsing",
          summary: "Marknotas met Namibiese bronne.",
          cta: "Lees notas 1 tot 4",
          href: `${prefix}/research`,
          image: STORY_MEDIA.studentMarketFieldwork,
          alt: "Redaksionele collage van veldnavorsers met knipborde tydens marknavorsing langs geskeurde seruleum- en okerpapier",
        },
        {
          title: "Praktyk",
          summary: "Besigheidsadvies en markstudies op skrif.",
          cta: "Sien praktyk",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.oryxPracticeDesk,
          alt: "Skoon argitektoniese studiolessenaar met ’n oop notaboek voor die sonverligte Namibiese berge",
        },
        {
          title: "Ondernemings",
          summary: "Corner Spa is voltooi. Oryx het onttrek.",
          cta: "Sien rekord",
          href: `${prefix}/ventures`,
          image: STORY_MEDIA.studentVentureWorkshop,
          alt: "Illustratiewe collage van ’n handwerk-werkswinkel met terracotta- en saliepapiervorms",
        },
        {
          title: "Aankondigings",
          summary: "Gedateerde kennisgewings in een lys.",
          cta: "Bekyk lys",
          href: `${prefix}/announcements`,
          image: STORY_MEDIA.oryxInstitutePlate,
          alt: "Gegraveerde Namibiese orikskop op handgeskepte katoenpapier met gebrande oranje en diepblougroen geometriese skywe",
        },
      ]
    : [
        {
          title: "Research",
          summary: "Market notes with named Namibian sources.",
          cta: "Read notes 1 to 4",
          href: `${prefix}/research`,
          image: STORY_MEDIA.studentMarketFieldwork,
          alt: "Editorial collage illustrating field researchers reviewing clipboards with a local shopkeeper beside torn cerulean paper and an ochre disc",
        },
        {
          title: "Practice",
          summary: "Business counsel and market studies in writing.",
          cta: "See practice",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.oryxPracticeDesk,
          alt: "Clean sunlit architectural desk with open notebook overlooking quiet Namibian desert hills",
        },
        {
          title: "Ventures",
          summary: "Corner Spa is closed. Oryx exited the project.",
          cta: "See record",
          href: `${prefix}/ventures`,
          image: STORY_MEDIA.studentVentureWorkshop,
          alt: "Editorial collage illustrating hands-on workshop production with botanical jars beside torn terracotta paper and a sage disc",
        },
        {
          title: "Announcements",
          summary: "Dated public notices in one list.",
          cta: "View notices",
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
          deliverable: "Skriftelike besluitrekord",
          scope:
            "Werk een-tot-een deur aanstelling, pryse of registrasie. Jy kry ’n skriftelike rekord.",
          questionPrompt:
            "Voorbeeldvraag is watter eenheidsprys nodig is voor jy personeel aanstel.",
          ctaLabel: "Vra omvang aan",
          href: `${prefix}/apply?interest=owners-desk`,
        },
        "market-rd": {
          name: "Marknavorsing en ontwikkeling",
          division: "Navorsingsafdeling",
          deliverable: "Brongebaseerde markverslag",
          scope:
            "Bestel markgrootte en mededingernavorsing in Namibië voordat jy geld verbind.",
          questionPrompt:
            "Voorbeeldvraag is of koopvraag in Windhoek of Oshana dié diens dra.",
          ctaLabel: "Bespreek markstudie",
          href: `${prefix}/apply?interest=market-rd`,
        },
      }
    : {
        "owners-desk": {
          name: "Owner’s Desk",
          division: "Practice division",
          deliverable: "Written decision record",
          scope:
            "Work through hiring, pricing, or registration one-on-one. You leave with a written record.",
          questionPrompt:
            "A typical question asks what price holds before you hire staff.",
          ctaLabel: "Request scope",
          href: `${prefix}/apply?interest=owners-desk`,
        },
        "market-rd": {
          name: "Market R&D",
          division: "Research division",
          deliverable: "Source-cited market report",
          scope:
            "Commission demand sizing and competitor benchmarks across Namibia before you spend capital.",
          questionPrompt:
            "A typical question asks if buyer demand supports a new service.",
          ctaLabel: "Scope a study",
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
                    loading={idx < 2 ? "eager" : "lazy"}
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
            <h1 className="hero-title max-w-4xl">
              {af
                ? "Hou op raai in Namibië."
                : "Stop guessing in Namibia."}
            </h1>
            <div className="mt-6 grid gap-7">
              <p className="hero-sub max-w-[52ch]">
                {af
                  ? "Kry ’n skriftelike plan of markstudie voordat jy spandeer."
                  : "Get a written plan or market study before you spend."}
              </p>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="grid gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <AppLink
                      href={`${prefix}/apply`}
                      className="btn btn--hero-primary w-fit"
                    >
                      {af ? "Kry ’n kwotasie" : "Get a quote"}
                    </AppLink>
                    <AppLink
                      href={`${prefix}/research#tools`}
                      className="btn btn--cream w-fit"
                    >
                      {af ? "VET-heffingberamer" : "VET levy estimator"}
                    </AppLink>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-white/85">
                    <AppLink
                      href={`${prefix}/practice`}
                      className="underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
                    >
                      {af ? "Die Eienaar se Lessenaars" : "Owner’s Desk"}
                    </AppLink>
                    <AppLink
                      href={`${prefix}/research`}
                      className="underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
                    >
                      {af ? "Marknavorsing" : "Market R&D"}
                    </AppLink>
                    <span className="text-white/70">
                      {af
                        ? "Antwoord binne 2 werksdae"
                        : "Replies within 2 working days"}
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center gap-2.5"
                  onMouseEnter={() => setHeroControlsInteracting(true)}
                  onMouseLeave={() => setHeroControlsInteracting(false)}
                  onFocusCapture={() => setHeroControlsInteracting(true)}
                  onBlurCapture={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setHeroControlsInteracting(false);
                    }
                  }}
                >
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
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll-cue hidden lg:inline-flex"
          aria-label={af ? "Rol af na inhoud" : "Scroll down to explore"}
          onClick={() => {
            const target = document.getElementById("how-it-works");
            if (!target) return;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
          }}
        >
          <ArrowDown className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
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
              {af
                ? "Vier dele in een Namibiese instituut."
                : "Four parts inside one institution."}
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
                {af ? "Beskikbaar vandag." : "Available today."}
              </h2>
              <p className="mt-3 measure text-[var(--ink)]">
                {af
                  ? "Bespreek besigheidsadvies of Namibiese marknavorsing. Kursusse open na NTA-registrasie."
                  : "Book business counsel or Namibian market research. Courses open after NTA registration."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 shrink-0">
              <AppLink href={`${prefix}/research#tools`} className="btn--quiet">
                <span>
                  {af ? "VET-heffingberamer" : "VET levy estimator"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
              <AppLink href={`${prefix}/research#notes`} className="btn--quiet">
                <span>
                  {af ? "Navorsingsnotas 1 tot 4" : "Research Notes 1 to 4"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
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
                    {af ? "Die Eienaar se Lessenaars" : "Owner’s Desk"}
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
                  src={STORY_MEDIA.oryxMonographFolio}
                  alt={
                    af
                      ? "Gedrukte voorbeeld-besluitrekord en navorsingsomslag op warm Namibiese katoenpapier"
                      : "Printed advisory decision record folio and research sheets resting on warm stone desk"
                  }
                  className="w-full h-full object-cover"
                />
                <div className="img-aperture" aria-hidden="true" />
              </figure>

              <div className="panel tone-card--ochre p-6 md:p-7 grid gap-3">
                <p className="meta">
                  {af
                    ? "Voorbeeldsjabloon, PDF, 2 bladsye"
                    : "Sample template, PDF, 2 pages"}
                </p>
                <h3 className="h-sub">
                  {af
                    ? "Sien die dokument vooraf."
                    : "See the document first."}
                </h3>
                <p className="text-sm md:text-base text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Bekyk die sjabloon van ’n besluitrekord. Geen versinde kliëntsyfers nie."
                    : "Preview the template for a written decision record. It holds no client claims."}
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <a
                    href="/downloads/oryx-sample-decision-record.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--sm"
                  >
                    {af ? "Laai voorbeeld-PDF af" : "Preview sample PDF"}
                  </a>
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
                ? "Gedateerde mylpale."
                : "Dated milestones."}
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

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <AppLink href={`${prefix}/register`} className="btn--quiet">
              <span>
                {af ? "Lees alle inskrywings" : "Read all entries"}
              </span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
            </AppLink>
          </div>

          <div className="mt-10 pt-8 border-t border-[var(--rule)] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="grid gap-1 max-w-2xl">
              <p className="meta">
                {af
                  ? "Voltooide argief, 17 Des. 2026"
                  : "Completed archive, 17 December 2026"}
              </p>
              <p className="text-sm text-[var(--ink)] leading-relaxed">
                {af
                  ? "Corner Spa is voltooi. Oryx het onttrek, en die prysstudie bly in die argief."
                  : "Corner Spa is closed. Oryx exited the project, and the price study stays on archive."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <AppLink href={`${prefix}/ventures`} className="link-type text-sm font-medium">
                {af ? "Ondernemingsrekord" : "Venture record"}
              </AppLink>
              <AppLink href={`${prefix}/blog/corner-spa`} className="link-type text-sm font-medium">
                {af ? "Argiefnota" : "Archive note"}
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section
        id="partners"
        data-chapter={af ? "Vennoot" : "Partner"}
        className="on-paper py-12 sm:py-16"
        aria-label={af ? "Tegnologievennoot" : "Technology partner"}
      >
        <div className="shell">
          <PartnerStrip minimal />
        </div>
      </section>
    </div>
  );
}
