"use client";

import { HumanGlobeOverlay } from "../components/HumanGlobeOverlay";
import { PartnerStrip } from "../components/PartnerStrip";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { REGISTER_ENTRIES, RESEARCH_NOTES } from "../data/site";
import { STORY_MEDIA } from "../lib/media";

export function HomePage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const register = REGISTER_ENTRIES[locale];

  const pathways = af
    ? [
        {
          title: "Marknavorsing",
          body: "Brongebaseerde markgrootte en mededingers voor jy spandeer.",
          href: `${prefix}/research`,
          cta: "Bekyk studies",
        },
        {
          title: "Navorsingsnotas",
          body: "Vier gepubliseerde notas met elke primêre bron genoem.",
          href: `${prefix}/research#notes`,
          cta: "Lees notas",
        },
        {
          title: "Bestel ’n studie",
          body: "Spreek omvang, tydlyn en vaste NAD-kwotasie met die kantoor af.",
          href: `${prefix}/contact`,
          cta: "Kontak kantoor",
        },
      ]
    : [
        {
          title: "Market R&D",
          body: "Source-cited demand sizing and benchmarks before you spend.",
          href: `${prefix}/research`,
          cta: "Explore studies",
        },
        {
          title: "Research Notes",
          body: "Four published notes citing every primary Namibian source.",
          href: `${prefix}/research#notes`,
          cta: "Read notes",
        },
        {
          title: "Commission a study",
          body: "Agree scope, timeline, and a fixed NAD quote with the office.",
          href: `${prefix}/contact`,
          cta: "Contact office",
        },
      ];

  const processSteps = af
    ? [
        {
          num: "01",
          title: "Stuur die vraag",
          body: "Beskryf die markvraag in een kort nota aan die kantoor.",
        },
        {
          num: "02",
          title: "Bevestig omvang en fooi",
          body: "Ons stuur ’n vaste NAD-kwotasie op skrif binne twee werksdae.",
        },
        {
          num: "03",
          title: "Ontvang die verslag",
          body: "Jy kry ’n gedateerde, brongebaseerde navorsingsverslag.",
        },
      ]
    : [
        {
          num: "01",
          title: "Send your question",
          body: "Write the market research question in one short brief.",
        },
        {
          num: "02",
          title: "Agree scope and fee",
          body: "We send a fixed NAD quote in writing within two working days.",
        },
        {
          num: "03",
          title: "Receive the report",
          body: "You leave with a dated, source-cited research report.",
        },
      ];

  return (
    <div>
      {/* 1. Centered Monumental Editorial Hero */}
      <section className="hero">
        <div className="shell hero-stack">
          <div className="hero-copy">
            <h1 className="hero-title">
              {af
                ? "Primêre navorsing vir Namibië."
                : "Primary research for Namibia."}
            </h1>

            <p className="hero-sub">
              {af
                ? "Brongebaseerde markstudies, uitvoerbaarheidsontleding en oop veldnotas vanuit Windhoek."
                : "Source-cited market studies, feasibility analysis, and open field notes from Windhoek."}
            </p>

            <div className="pt-2">
              <AppLink href={`${prefix}/research`} className="btn btn--maroon">
                {af ? "Lees navorsingsnotas" : "Read research notes"}
              </AppLink>
            </div>
          </div>

          <figure className="hero-stage-frame">
            <SafeImage
              src={STORY_MEDIA.oryxHeroLeadership}
              alt={
                af
                  ? "Silwergelatien-diptiekafdruk van Tangi Iigonda, Paulus en Johannes met ’n smal maroen skeidslyn en ’n fyn getekende boog op handgemaakte roompapier"
                  : "Silver-gelatin diptych print of Tangi Iigonda, Paulus, and Johannes divided by a narrow oxblood rule from handmade cream paper with a fine drafting arc"
              }
              className="hero-stage-img"
              loading="eager"
              priority
              sizes="(max-width: 768px) 100vw, 960px"
            />
            <HumanGlobeOverlay variant="landscape" className="globe-aura--collage" />
          </figure>
        </div>
      </section>

      {/* 2. Open Top-Ruled Index (Three parallel destinations, no box clutter, no non-sequential numbering) */}
      <section
        aria-label={af ? "Kies jou roete" : "Where to start"}
        className="on-paper pb-20 sm:pb-24"
      >
        <div className="shell pt-6">
          <div className="grid gap-10 md:grid-cols-3 border-t border-[var(--rule)] pt-10">
            {pathways.map((item) => (
              <AppLink
                key={item.title}
                href={item.href}
                className="flex flex-col justify-between gap-6 group"
              >
                <div className="grid gap-2.5">
                  <h2 className="h-sub group-hover:text-[var(--maroon)] dark:group-hover:text-[var(--maroon-ink)] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-[15px] text-[var(--muted)] leading-relaxed max-w-[34ch]">
                    {item.body}
                  </p>
                </div>
                <span className="btn--quiet w-fit text-sm font-medium">
                  {item.cta}
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Research Desk + Sequential 3-Step Process + Single Oxblood Statement Band + Unadorned Practice Plate */}
      <section
        id="practice"
        data-chapter={af ? "Praktyk" : "Practice"}
        className="on-paper section"
      >
        <div className="shell grid gap-20">
          <div className="grid gap-5 max-w-3xl">
            <h2 className="h-section">
              {af
                ? "Een navorsingslessenaar. Vaste skriftelike omvang."
                : "One research desk. Fixed written scope."}
            </h2>
            <p className="measure text-[var(--muted)] text-lg leading-relaxed">
              {af
                ? "Bestel ’n Namibiese markstudie met duidelike aflewerbares en bronne. Geakkrediteerde kursusse bly gepouseer tot NTA-registrasie."
                : "Commission a Namibian market study with clear deliverables and named sources. Accredited courses stay paused until NTA registration."}
            </p>
          </div>

          <article className="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-center">
            <figure className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--paper-2)]">
              <SafeImage
                src={STORY_MEDIA.oryxPaulusResearch}
                alt={
                  af
                    ? "Silwergelatien-diptiekafdruk van Paulus wat ’n oop notaboek by ’n kliptafel bestudeer met ’n smal tealskeidslyn en fyn boog op roompapier"
                    : "Silver-gelatin diptych print of Paulus studying an open notebook at a stone table, divided by a thin teal bar from handmade cream paper with a fine drafting arc"
                }
                className="w-full h-full object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 54vw"
              />
            </figure>
            <div className="grid gap-6 max-w-md lg:pl-4">
              <div className="grid gap-3">
                <h3 className="h-sub text-[1.75rem]">
                  {af ? "Marknavorsing (Market R&D)" : "Market R&D"}
                </h3>
                <p className="text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Uitvoerbaarheid, markgrootte en mededinger-ondersoeke gegrond op primêre Namibiese bewyse."
                    : "Feasibility, demand sizing, and competitor benchmarks grounded in primary Namibian evidence."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <AppLink
                  href={`${prefix}/apply?interest=market-rd`}
                  className="btn"
                >
                  {af ? "Bespreek markstudie" : "Scope a study"}
                </AppLink>
                <AppLink
                  href={`${prefix}/research`}
                  className="btn--quiet text-sm font-medium"
                >
                  {af ? "Lees notas 1 tot 4" : "Read notes 1 to 4"}
                </AppLink>
              </div>
            </div>
          </article>

          {/* Sequential Process Steps (genuine sequence: 01 -> 02 -> 03) */}
          <div className="grid gap-10 md:grid-cols-3 border-t border-[var(--rule)] pt-10">
            {processSteps.map((step) => (
              <div key={step.num} className="grid gap-3 content-start">
                <span className="font-serif text-2xl text-[var(--maroon)] dark:text-[var(--maroon-ink)] tnum">
                  {step.num}
                </span>
                <h3 className="h-sub">{step.title}</h3>
                <p className="text-[15px] text-[var(--muted)] leading-relaxed max-w-[34ch]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          {/* Single Bold Oxblood Statement Band */}
          <div className="price-band-maroon flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <p className="font-serif text-2xl sm:text-[2rem] leading-[1.2] text-[#fbfaf8] max-w-xl">
              {af
                ? "Vaste kwotasie op skrif voordat werk begin. Omvangbepaling is gratis."
                : "Fixed quote in writing before work begins. Scoping is free."}
            </p>
            <AppLink href={`${prefix}/apply`} className="btn btn--hero-primary shrink-0">
              {af ? "Begin jou brief" : "Start your brief"}
            </AppLink>
          </div>

          {/* Unadorned Documentary Plate + Quiet Editorial Caption (zero competing red overlay) */}
          <figure className="grid gap-5">
            <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[2px] bg-[var(--paper-2)]">
              <SafeImage
                src={STORY_MEDIA.oryxTeamRoundtable}
                alt={
                  af
                    ? "Silwergelatienafdruk van Tangi Iigonda, Paulus en Johannes rondom ’n travertyntafel met ’n mat leisteenblou papierstrook onderaan"
                    : "Silver-gelatin archival print of Tangi Iigonda, Paulus, and Johannes seated at a travertine table above a matte slate-blue paper band"
                }
                className="w-full h-full object-cover"
                style={{ objectPosition: "50% 60%" }}
                sizes="(max-width: 1024px) 100vw, 1320px"
              />
            </div>
            <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 border-b border-[var(--rule)] pb-5">
              <span className="font-serif text-xl sm:text-2xl text-[var(--ink)]">
                {af
                  ? "Duidelike besluite voor kapitaal beweeg."
                  : "Evidence before capital moves."}
              </span>
              <AppLink
                href={`${prefix}/about`}
                className="btn--quiet text-sm font-medium shrink-0"
              >
                {af ? "Oor Oryx" : "About Oryx"}
              </AppLink>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 4. Research Notes 1 to 4 (open hairline-ruled index on paper-2) */}
      <section
        id="research-notes"
        data-chapter={af ? "Navorsingsnotas" : "Research Notes"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="h-section">
              {af ? "Navorsingsnotas 1 tot 4." : "Research Notes 1 to 4."}
            </h2>
            <AppLink
              href={`${prefix}/research#notes`}
              className="btn--quiet text-sm font-medium shrink-0"
            >
              {af ? "Lees alle notas" : "Read full notes"}
            </AppLink>
          </div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-start">
            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {RESEARCH_NOTES.map((note) => (
                <article
                  key={note.id}
                  className="border-t border-[var(--rule)] pt-6 flex flex-col justify-between gap-5"
                >
                  <div className="grid gap-2.5">
                    <span className="text-sm text-[var(--maroon)] dark:text-[var(--maroon-ink)] font-medium tnum">
                      {note.number}, {note.year}
                    </span>
                    <h3 className="h-sub">{note.title}</h3>
                    <p className="text-[15px] text-[var(--muted)] leading-relaxed">
                      {note.lede}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <AppLink
                      href={`${prefix}/research#notes`}
                      className="btn--quiet text-sm font-medium"
                    >
                      {af ? "Lees nota" : "Read note"}
                    </AppLink>
                    <span className="text-sm text-[var(--muted)] tnum">
                      {note.sources.length}{" "}
                      {af ? "bronne" : note.sources.length === 1 ? "source" : "sources"}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <figure className="grid gap-4">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--paper)]">
                <SafeImage
                  src={STORY_MEDIA.oryxBrandedArchive}
                  alt={
                    af
                      ? "Silwergelatien-diptiekafdruk van twee gebonde navorsingsmonografieë, ’n geelkoperliniaal en beker met ’n maroen skeidslyn en fyn reghoekige buitelyn op roompapier"
                      : "Silver-gelatin diptych print of two bound monographs, a brass ruler, and a ceramic cup, divided by a maroon bar from handmade cream paper with a fine rectangular outline"
                  }
                  className="w-full h-full object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                />
              </div>
              <figcaption className="text-sm text-[var(--muted)] leading-relaxed">
                {af
                  ? "Alle vier notas noem hul primêre bronne (NSA, NTA, NQA en ILOSTAT) en bly oop sonder ’n rekening."
                  : "All four notes cite their primary sources (NSA, NTA, NQA, and ILOSTAT) and stay open without an account."}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Public Register (clean horizontal hairline ledger directly on paper) */}
      <section
        id="the-register"
        data-chapter={af ? "Die register" : "The register"}
        className="on-paper section"
      >
        <div className="shell grid gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="h-section">
              {af ? "Die openbare register." : "The public register."}
            </h2>
            <AppLink
              href={`${prefix}/register`}
              className="btn--quiet text-sm font-medium shrink-0"
            >
              {af ? "Alle inskrywings" : "All entries"}
            </AppLink>
          </div>

          <div className="ledger">
            {register.map((entry) => (
              <div key={entry.date + entry.text} className="ledger-row">
                <p className="ledger-date">{entry.date}</p>
                <p className="text-[var(--ink)] measure leading-relaxed">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dark Institutional Status Band (clean uncropped diptych, zero duplicated mosaic) */}
      <section
        id="status"
        data-chapter={af ? "Status" : "Status"}
        className="on-ink section"
      >
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
          <div className="grid gap-6">
            <h2 className="h-section text-[#fbfaf8]">
              {af ? "Status en grense." : "Status and disclosures."}
            </h2>
            <p className="text-white/80 measure leading-relaxed">
              {af
                ? "Oryx werk vanuit ’n kantoor in Windhoek terwyl dit opleidingsverskafferregistrasie by die Namibia Training Authority nastreef. Geen openbare kampus of klasgelddeposito’s voor goedkeuring nie."
                : "Oryx operates an office in Windhoek while pursuing training-provider registration with the Namibia Training Authority. No public campus or tuition deposits before approval."}
            </p>
            <div className="pt-2">
              <AppLink href={`${prefix}/status`} className="btn btn--hero-primary">
                {af ? "Lees volle status" : "Read full status"}
              </AppLink>
            </div>
          </div>

          <div className="grid gap-10">
            <div className="grid gap-8 sm:grid-cols-2 border-t border-white/15 pt-7">
              <div className="grid gap-2.5 content-start">
                <span className="text-sm font-medium text-[#f09aa7]">
                  {af ? "NTA en NQA" : "NTA and NQA"}
                </span>
                <h3 className="h-sub text-[#fbfaf8]">
                  {af ? "Voor-registrasie" : "Pre-registration"}
                </h3>
                <p className="text-[15px] text-white/75 leading-relaxed">
                  {af
                    ? "Nie geregistreer of geakkrediteer nie. Kursusse en NQF-krediete bly gepouseer tot formele bevestiging."
                    : "Not yet registered or accredited. Courses and NQF credits remain paused until formal confirmation."}
                </p>
              </div>
              <div className="grid gap-2.5 content-start">
                <span className="text-sm font-medium text-white/65 tnum">
                  {af ? "17 Des. 2026" : "17 Dec 2026"}
                </span>
                <h3 className="h-sub text-[#fbfaf8]">
                  {af ? "Corner Spa voltooi" : "Corner Spa closed"}
                </h3>
                <p className="text-[15px] text-white/75 leading-relaxed">
                  {af
                    ? "Oryx het die projek voltooi en onttrek. Die prysstudie bly slegs as veldargief beskikbaar."
                    : "Oryx completed and exited the project. The pricing schedule stays published strictly as a field archive."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-4">
              <figure className="aspect-[4/3] overflow-hidden rounded-[2px] bg-white/[0.04]">
                <SafeImage
                  src={STORY_MEDIA.founderWindhoekStudio}
                  alt={
                    af
                      ? "Silwergelatienafdruk van Tangi Iigonda in ’n Windhoek-ateljee bo ’n mat diepblou-groen papierstrook"
                      : "Silver-gelatin archival print of Tangi Iigonda standing beside a travertine table in Windhoek above a matte deep teal-blue paper band"
                  }
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "58% 35%" }}
                  sizes="(max-width: 640px) 100vw, 32vw"
                />
              </figure>
              <figure className="aspect-[4/3] overflow-hidden rounded-[2px] bg-white/[0.04]">
                <SafeImage
                  src={STORY_MEDIA.oryxPaulusJohannesField}
                  alt={
                    af
                      ? "Silwergelatien-veldafdruk van Paulus en Johannes in Windhoek"
                      : "Silver-gelatin archival field photograph of Paulus and Johannes in Windhoek"
                  }
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "50% 40%" }}
                  sizes="(max-width: 640px) 100vw, 26vw"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing Brief CTA + Flat Partner Row (blends directly into the dune footer) */}
      <section
        id="partners"
        data-chapter={af ? "Kontak en Vennoot" : "Brief and Partner"}
        className="on-paper section"
      >
        <div className="shell grid gap-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-[var(--rule)] pt-12">
            <div className="grid gap-3 max-w-2xl">
              <p className="text-sm text-[var(--muted)]">
                {af
                  ? "Maandag tot Vrydag, 08:00–17:00 CAT, Windhoek"
                  : "Monday to Friday, 08:00–17:00 CAT, Windhoek"}
              </p>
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
              {af ? "Kry ’n kwotasie" : "Get a quote"}
            </AppLink>
          </div>

          <PartnerStrip minimal />
        </div>
      </section>
    </div>
  );
}
