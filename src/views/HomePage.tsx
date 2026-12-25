"use client";

import { ArrowRight } from "lucide-react";
import { EditorialBandPlate } from "../components/EditorialBandPlate";
import { PartnerStrip } from "../components/PartnerStrip";
import { ResearchTools } from "../components/ResearchTools";
import { SafeImage } from "../components/SafeImage";
import { TiledMosaicPlate } from "../components/TiledMosaicPlate";
import { AppLink, useRouter } from "../context/RouterContext";
import { REGISTER_ENTRIES, RESEARCH_NOTES } from "../data/site";
import { STORY_MEDIA } from "../lib/media";

export function HomePage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const register = REGISTER_ENTRIES[locale];

  const findPathCards = af
    ? [
        {
          kicker: "01 · Praktyk",
          title: "Die Eienaar se Lessenaar",
          body: "Skriftelike besluitrekord oor pryse, aanstelling of opstelling.",
          href: `${prefix}/practice`,
          cta: "Bekyk praktyk",
        },
        {
          kicker: "02 · Navorsing",
          title: "Marknavorsing",
          body: "Brongebaseerde markgrootte en mededingers voor jy spandeer.",
          href: `${prefix}/research`,
          cta: "Bekyk studies",
        },
        {
          kicker: "03 · Gereedskap",
          title: "VET-heffingberamer",
          body: "Bereken Namibië se 1%-heffing en gereedheidslys gratis.",
          href: "#tools",
          cta: "Open beramer",
        },
      ]
    : [
        {
          kicker: "01 · Practice",
          title: "Owner’s Desk",
          body: "Written decision record for pricing, hiring, or setup.",
          href: `${prefix}/practice`,
          cta: "Explore practice",
        },
        {
          kicker: "02 · Research",
          title: "Market R&D",
          body: "Source-cited demand sizing and benchmarks before you spend.",
          href: `${prefix}/research`,
          cta: "Explore studies",
        },
        {
          kicker: "03 · Tool",
          title: "VET levy estimator",
          body: "Estimate Namibia’s 1% payroll levy and readiness checklist.",
          href: "#tools",
          cta: "Open estimator",
        },
      ];

  const processSteps = af
    ? [
        {
          num: "01",
          title: "Stuur die vraag",
          body: "Beskryf die besluit of markvraag in een kort nota aan die kantoor.",
        },
        {
          num: "02",
          title: "Bevestig omvang & fooi",
          body: "Ons stuur ’n vaste NAD-kwotasie op skrif binne twee werksdae.",
        },
        {
          num: "03",
          title: "Ontvang die rekord",
          body: "Jy kry ’n gedateerde besluitrekord of brongebaseerde verslag.",
        },
      ]
    : [
        {
          num: "01",
          title: "Send question",
          body: "Write the business decision or market question in one short brief.",
        },
        {
          num: "02",
          title: "Agree scope & fee",
          body: "We send a fixed NAD quote in writing within two working days.",
        },
        {
          num: "03",
          title: "Receive the record",
          body: "You leave with a dated decision record or source-cited brief.",
        },
      ];

  return (
    <div>
      {/* 1. Static Full-Colour Windhoek Hero (NO autoplay carousel, NO Ken Burns) */}
      <section className="hero">
        <div className="hero-media">
          <SafeImage
            src={STORY_MEDIA.oryxHeroLeadership}
            alt={
              af
                ? "Tangi Iigonda, Paulus en Johannes in ’n sonverligte Windhoek-argitektuurateljee met uitsig oor die Khomas Hochland-heuwels"
                : "Tangi Iigonda, Paulus, and Johannes standing inside a sunlit Windhoek architectural studio overlooking Khomas Hochland hills"
            }
            className="w-full h-full object-cover"
            loading="eager"
            priority
            sizes="100vw"
          />
        </div>
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-content">
          <div className="shell">
            <div className="max-w-3xl grid gap-6">
              <div className="w-fit">
                <span className="hero-status-pill">
                  <span className="status-dot-ochre" aria-hidden="true" />
                  <span>
                    {af
                      ? "Nog nie NTA-geregistreer nie · kursusse gepouseer"
                      : "Not yet NTA-registered · courses paused"}
                  </span>
                </span>
              </div>

              <h1 className="hero-title">
                {af
                  ? "Hou op raai in Namibië."
                  : "Stop guessing in Namibia."}
              </h1>

              <p className="hero-sub max-w-[50ch]">
                {af
                  ? "Skriftelike besigheidsadvies en primêre marknavorsing vanuit Windhoek, voor jy kapitaal verbind."
                  : "Written business counsel and primary market research from Windhoek, before you commit capital."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <AppLink href={`${prefix}/apply`} className="btn btn--hero-primary">
                  <span>{af ? "Kry ’n kwotasie" : "Get a quote"}</span>
                  <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </AppLink>
                <a href="#tools" className="btn btn--cream">
                  <span>{af ? "VET-heffingberamer" : "VET levy estimator"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Above-Fold Glass "Find Your Path" Cards */}
      <section
        aria-label={af ? "Kies jou roete" : "Find your path"}
        className="on-paper pb-16 sm:pb-24"
      >
        <div className="shell find-path-wrap">
          <div className="grid gap-6 md:grid-cols-3">
            {findPathCards.map((card, idx) => {
              const isAnchor = card.href.startsWith("#");
              const delay = String(idx + 1);
              const content = (
                <>
                  <div className="grid gap-3">
                    <span className="micro-label text-[var(--maroon)]">{card.kicker}</span>
                    <h2 className="h-sub">{card.title}</h2>
                    <p className="text-sm text-[var(--ink)] leading-relaxed">{card.body}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink)] mt-auto pt-7">
                    <span>{card.cta}</span>
                    <ArrowRight className="btn-arr w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </>
              );

              return isAnchor ? (
                <a
                  key={card.title}
                  href={card.href}
                  data-reveal
                  data-reveal-delay={delay}
                  className="glass-card p-8 sm:p-9 flex flex-col justify-between group"
                >
                  {content}
                </a>
              ) : (
                <AppLink
                  key={card.title}
                  href={card.href}
                  data-reveal
                  data-reveal-delay={delay}
                  className="glass-card p-8 sm:p-9 flex flex-col justify-between group"
                >
                  {content}
                </AppLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Practice Service Cards + 3 Numbered Steps + Rare Maroon Price-Signal Band */}
      <section
        id="practice"
        data-chapter={af ? "Praktyk" : "Practice"}
        className="on-paper section"
      >
        <div className="shell grid gap-16">
          <div className="grid gap-5 max-w-3xl" data-reveal>
            <span className="kicker">
              <span>{af ? "Beskikbaar vandag" : "Available today"}</span>
            </span>
            <h2 className="h-section">
              {af
                ? "Twee lessenaars. Vaste skriftelike omvang."
                : "Two desks. Fixed written scope."}
            </h2>
            <p className="measure text-[var(--ink)] leading-relaxed">
              {af
                ? "Werk een-tot-een op ’n besluit of bestel ’n Namibiese markstudie. Geakkrediteerde kursusse bly gepouseer tot NTA-registrasie."
                : "Work through a live decision one-on-one or commission a Namibian market study. Accredited courses stay paused until NTA registration."}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Owner's Desk */}
            <article
              data-reveal
              data-reveal-delay="1"
              className="glass-card overflow-hidden flex flex-col"
            >
              <figure className="plate aspect-[4/3] w-full rounded-none shadow-none">
                <SafeImage
                  src={STORY_MEDIA.oryxJohannesCounsel}
                  alt={
                    af
                      ? "Johannes bespreek ’n grootboek in ’n maroen leerlêer met ’n Namibiese sake-eienaar by ’n eikehouttafel"
                      : "Johannes reviewing a written ledger in an open maroon leather folio across an oak table with a business owner"
                  }
                  className="w-full h-full object-cover object-[50%_18%]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </figure>
              <div className="p-8 sm:p-10 flex flex-col justify-between gap-6 flex-1">
                <div className="grid gap-3">
                  <span className="micro-label text-[var(--maroon)]">
                    {af ? "Praktykafdeling" : "Practice division"}
                  </span>
                  <h3 className="h-sub">
                    {af ? "Die Eienaar se Lessenaar" : "Owner’s Desk"}
                  </h3>
                  <p className="text-[var(--ink)] leading-relaxed">
                    {af
                      ? "Een-tot-een advies oor pryse, aanstelling, koste of opstelling. Jy verlaat die sessie met ’n skriftelike besluitrekord."
                      : "One-on-one counsel on pricing, hiring, unit costs, or setup. You leave with a written decision record."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <AppLink
                    href={`${prefix}/apply?interest=owners-desk`}
                    className="btn"
                  >
                    <span>{af ? "Vra omvang aan" : "Request scope"}</span>
                    <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </AppLink>
                  <a
                    href="/downloads/oryx-sample-decision-record.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-sweep-link text-sm font-semibold py-2"
                  >
                    {af ? "Voorbeeld-PDF" : "Sample record PDF"}
                  </a>
                </div>
              </div>
            </article>

            {/* Market R&D */}
            <article
              data-reveal
              data-reveal-delay="2"
              className="glass-card overflow-hidden flex flex-col"
            >
              <figure className="plate aspect-[4/3] w-full rounded-none shadow-none">
                <SafeImage
                  src={STORY_MEDIA.oryxPaulusResearch}
                  alt={
                    af
                      ? "Paulus hersien ’n notaboek en maroen linne-navorsingsband op ’n kalksteenlessenaar"
                      : "Paulus reviewing an open notebook and maroon linen research volume on a sunlit limestone desk"
                  }
                  className="w-full h-full object-cover object-[50%_18%]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </figure>
              <div className="p-8 sm:p-10 flex flex-col justify-between gap-6 flex-1">
                <div className="grid gap-3">
                  <span className="micro-label text-[var(--maroon)]">
                    {af ? "Navorsingsafdeling" : "Research division"}
                  </span>
                  <h3 className="h-sub">
                    {af ? "Marknavorsing" : "Market R&D"}
                  </h3>
                  <p className="text-[var(--ink)] leading-relaxed">
                    {af
                      ? "Uitvoerbaarheid, markgrootte en mededinger-ondersoeke gegrond op primêre Namibiese bewyse."
                      : "Feasibility, demand sizing, and competitor benchmarks grounded in primary Namibian evidence."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <AppLink
                    href={`${prefix}/apply?interest=market-rd`}
                    className="btn"
                  >
                    <span>{af ? "Bespreek markstudie" : "Scope a study"}</span>
                    <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </AppLink>
                  <AppLink
                    href={`${prefix}/research`}
                    className="nav-sweep-link text-sm font-semibold py-2"
                  >
                    {af ? "Sien notas 1–4" : "Read notes 1–4"}
                  </AppLink>
                </div>
              </div>
            </article>
          </div>

          {/* 3 Numbered Steps */}
          <div className="grid gap-8 md:grid-cols-3 pt-4" data-reveal>
            {processSteps.map((step) => (
              <div key={step.num} className="grid gap-3 content-start">
                <span className="font-serif text-3xl text-[var(--maroon)] tnum">
                  {step.num}
                </span>
                <h3 className="h-sub">{step.title}</h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          {/* Rare Maroon Price-Signal Band */}
          <div
            data-reveal
            className="price-band-maroon flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
          >
            <div className="grid gap-2 max-w-2xl">
              <span className="micro-label text-white/75">
                {af ? "Deursigtige pryse" : "Clear engagement terms"}
              </span>
              <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#fbf8f1]">
                {af
                  ? "Vaste kwotasie op skrif. Voordat werk begin. Omvangbepaling is gratis."
                  : "Fixed quote in writing. Before work begins. Scoping is free."}
              </p>
            </div>
            <AppLink href={`${prefix}/apply`} className="btn btn--hero-primary shrink-0">
              <span>{af ? "Begin jou opdrag" : "Start your brief"}</span>
              <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>
          {/* Editorial Band Plate — Full-bleed documentary photography with maroon translucent band */}
          <div data-reveal>
            <EditorialBandPlate
              src={STORY_MEDIA.oryxTeamRoundtable}
              alt={
                af
                  ? "Tangi Iigonda, Paulus en Johannes hersien room- en maroenkleurige dossiers rondom ’n travertyntafel in skuins sonlig"
                  : "Tangi Iigonda, Paulus, and Johannes seated around a travertine table reviewing cream and maroon dossiers in angled sunlight"
              }
              objectPosition="50% 24%"
              kicker={af ? "Windhoek-praktyk" : "Windhoek practice"}
              headline={
                af
                  ? "Duidelike besluite voor kapitaal beweeg."
                  : "Evidence before capital moves."
              }
              ctaLabel={af ? "Lees oor Oryx" : "About Oryx"}
              ctaHref={`${prefix}/about`}
            />
          </div>
        </div>
      </section>

      {/* 4. Embedded Live VET Levy Estimator & Readiness Checklist */}
      <section
        id="tools"
        data-chapter={af ? "Beplanningsgereedskap" : "Planning tools"}
        className="on-paper-2 section"
      >
        <div className="shell">
          <ResearchTools embedded />
        </div>
      </section>

      {/* 5. Research Notes 1–4 + Workshop Documentary Plate */}
      <section
        id="research-notes"
        data-chapter={af ? "Navorsingsnotas" : "Research Notes"}
        className="on-paper section"
      >
        <div className="shell grid gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" data-reveal>
            <div className="grid gap-4 max-w-2xl">
              <span className="kicker">
                <span>{af ? "Oop navorsing" : "Open research"}</span>
              </span>
              <h2 className="h-section">
                {af ? "Navorsingsnotas 1 tot 4." : "Research Notes 1 to 4."}
              </h2>
            </div>
            <AppLink href={`${prefix}/research#notes`} className="nav-sweep-link text-sm font-semibold py-2 shrink-0">
              <span>{af ? "Lees alle notas" : "Read full notes"}</span>
              <ArrowRight className="btn-arr w-4 h-4 ml-1.5" strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start">
            <div className="grid gap-6 sm:grid-cols-2">
              {RESEARCH_NOTES.map((note, idx) => {
                const isLevyNote = note.id === "note-3";
                return (
                  <article
                    key={note.id}
                    data-reveal
                    data-reveal-delay={String((idx % 3) + 1)}
                    className="glass-card p-8 flex flex-col justify-between gap-5"
                  >
                    <div className="grid gap-2.5">
                      <span className="micro-label text-[var(--maroon)] tnum">
                        {note.number} · {note.year}
                      </span>
                      <h3 className="h-sub">{note.title}</h3>
                      <p className="text-sm text-[var(--ink)] leading-relaxed">
                        {note.lede}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      {isLevyNote ? (
                        <a href="#tools" className="nav-sweep-link text-xs font-bold uppercase tracking-[0.14em]">
                          {af ? "Open heffingberamer" : "Open levy estimator"}
                        </a>
                      ) : (
                        <AppLink
                          href={`${prefix}/research#notes`}
                          className="nav-sweep-link text-xs font-bold uppercase tracking-[0.14em]"
                        >
                          {af ? "Lees nota" : "Read note"}
                        </AppLink>
                      )}
                      <span className="text-xs text-[var(--muted)]">
                        {note.sources.length}{" "}
                        {af ? "bronne" : note.sources.length === 1 ? "source" : "sources"}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="grid gap-5" data-reveal data-reveal-delay="2">
              <figure className="plate aspect-[4/3] w-full">
                <SafeImage
                  src={STORY_MEDIA.oryxBrandedArchive}
                  alt={
                    af
                      ? "Maroen linne-monografieë, roomkleurige argiefboks met maroen lint, leerlêer en geelkoperliniaal op travertyn"
                      : "Maroon linen monographs, cream archival box tied with maroon grosgrain ribbon, leather folio, and brass ruler on travertine"
                  }
                  className="w-full h-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </figure>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {af
                  ? "Alle vier notas noem hul primêre bronne (insluitend NSA, NTA, NQA en ILOSTAT) en is oop sonder ’n rekening."
                  : "All four notes cite their primary sources (including NSA, NTA, NQA, and ILOSTAT) and stay open without an account."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Public Register Timeline */}
      <section
        id="the-register"
        data-chapter={af ? "Die register" : "The register"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal>
            <div className="grid gap-4">
              <span className="kicker">
                <span>{af ? "Gedateerde rekord" : "Dated record"}</span>
              </span>
              <h2 className="h-section">
                {af ? "Die openbare register." : "The public register."}
              </h2>
            </div>
            <AppLink href={`${prefix}/register`} className="nav-sweep-link text-sm font-semibold py-2">
              <span>{af ? "Alle inskrywings" : "All entries"}</span>
              <ArrowRight className="btn-arr w-4 h-4 ml-1.5" strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>

          <div className="ledger" data-reveal>
            {register.map((entry) => (
              <div key={entry.date + entry.text} className="ledger-row">
                <p className="ledger-date">{entry.date}</p>
                <p className="text-[var(--ink)] measure">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Dark Institutional Status Band */}
      <section
        id="status"
        data-chapter={af ? "Status" : "Status"}
        className="on-ink section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start">
          <div className="grid gap-5" data-reveal>
            <span className="micro-label text-white/70">
              {af ? "Regulatoriese bekendmaking" : "Regulatory disclosure"}
            </span>
            <h2 className="h-section text-[#fbf8f1]">
              {af ? "Status en grense." : "Status & disclosures."}
            </h2>
            <p className="text-white/80 measure leading-relaxed">
              {af
                ? "Oryx werk vanuit ’n kantoor in Windhoek terwyl dit opleidingsverskafferregistrasie by die Namibia Training Authority nastreef. Geen openbare kampus of klasgelddeposito’s voor goedkeuring nie."
                : "Oryx operates an office in Windhoek while pursuing training-provider registration with the Namibia Training Authority. No public campus or tuition deposits before approval."}
            </p>
            <div className="pt-2">
              <AppLink href={`${prefix}/status`} className="btn btn--hero-primary">
                <span>{af ? "Lees volle status" : "Read full status"}</span>
                <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div
                data-reveal
                data-reveal-delay="1"
                className="p-8 rounded-[3px] bg-white/[0.06] backdrop-blur-md grid gap-3"
              >
                <span className="micro-label text-[#e5a3ac]">NTA &amp; NQA</span>
                <h3 className="h-sub text-[#fbf8f1]">
                  {af ? "Voor-registrasie" : "Pre-registration"}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {af
                    ? "Nie geregistreer of geakkrediteer nie. Kursusse en NQF-krediete bly gepouseer tot formele bevestiging."
                    : "Not yet registered or accredited. Courses and NQF credits remain paused until formal confirmation."}
                </p>
              </div>
              <div
                data-reveal
                data-reveal-delay="2"
                className="p-8 rounded-[3px] bg-white/[0.06] backdrop-blur-md grid gap-3"
              >
                <span className="micro-label text-white/65">
                  {af ? "17 Des. 2026" : "17 Dec 2026"}
                </span>
                <h3 className="h-sub text-[#fbf8f1]">
                  {af ? "Corner Spa voltooi" : "Corner Spa closed"}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {af
                    ? "Oryx het die projek voltooi en onttrek. Die prysstudie bly slegs as veldargief beskikbaar."
                    : "Oryx completed and exited the project. The pricing schedule stays published strictly as a field archive."}
                </p>
              </div>
            </div>

            <div data-reveal data-reveal-delay="3">
              <TiledMosaicPlate
                variant="center-founder"
                surface="ink"
                focalSrc={STORY_MEDIA.founderWindhoekStudio}
                focalAlt={
                  af
                    ? "Tangi Iigonda in ’n sonverligte Windhoek-argitektuurateljee met uitsig oor die Khomas Hochland-heuwels"
                    : "Tangi Iigonda standing beside a travertine table in a sunlit Windhoek studio overlooking Khomas Hochland hills"
                }
                focalPosition="62% 14%"
                tiles={[
                  { src: STORY_MEDIA.oryxPaulusJohannesField, objectPosition: "50% 22%" },
                  { src: STORY_MEDIA.oryxBrandedArchive, objectPosition: "50% 50%" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Closing Brief CTA + Minimal Tangison Partner Strip */}
      <section
        id="partners"
        data-chapter={af ? "Kontak & Vennoot" : "Brief & Partner"}
        className="on-paper section"
      >
        <div className="shell grid gap-12">
          <div
            data-reveal
            className="glass-card p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
          >
            <div className="grid gap-3 max-w-2xl">
              <span className="micro-label text-[var(--maroon)]">
                {af ? "Ma–Vr 08:00–17:00 CAT · Windhoek" : "Mon–Fri 08:00–17:00 CAT · Windhoek"}
              </span>
              <h2 className="h-section">
                {af ? "Begin met jou brief." : "Start with your brief."}
              </h2>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Stuur die besluit of markvraag op jou lessenaar. Antwoord binne twee werksdae."
                  : "Send the decision or market question on your desk. Reply within two working days."}
              </p>
            </div>
            <AppLink href={`${prefix}/apply`} className="btn btn--maroon shrink-0">
              <span>{af ? "Kry ’n kwotasie" : "Get a quote"}</span>
              <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </AppLink>
          </div>

          <PartnerStrip minimal />
        </div>
      </section>
    </div>
  );
}
