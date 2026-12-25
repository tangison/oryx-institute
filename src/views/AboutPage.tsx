"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { SafeImage } from "../components/SafeImage";
import { TiledMosaicPlate } from "../components/TiledMosaicPlate";
import { OFFICE_CONTACT } from "../data/site";
import { ScrollTrigger } from "../lib/gsap";
import { STORY_MEDIA } from "../lib/media";

export function AboutPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const [openClaim, setOpenClaim] = useState(false);
  const [openBuilt, setOpenBuilt] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [openClaim, openBuilt]);

  return (
    <div>
      <PageHead
        title={
          af
            ? "Vir Namibië. Gebou om te reis."
            : "Made for Namibia. Built to travel."
        }
        standfirst={
          af
            ? "Oryx verbind vrae, gereedskap en praktiese werk vir mense wat dit moet gebruik."
            : "Oryx connects questions, tools and practical work for people who need to use them."
        }
      >
        <p className="meta mt-4">
          {af ? "Laas hersien: Desember 2026." : "Last reviewed: December 2026."}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <AppLink href={`${prefix}/apply`} className="btn">
            {af ? "Versoek omvang of vra 'n vraag" : "Request scope or ask a question"}
          </AppLink>
          <AppLink
            href={`${prefix}/register`}
            className="btn--quiet self-center"
          >
            <span>
              {af ? "Lees die openbare register" : "Read the public register"}
            </span>
            <span className="arr" aria-hidden="true">
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </span>
          </AppLink>
        </div>
      </PageHead>

      {/* Where the work begins */}
      <section
        id="about-standard"
        data-chapter={af ? "Een standaard" : "One standard"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
          <div className="grid gap-5" data-reveal>
            <h2 className="h-section">
              {af
                ? "Meer as een plek. Een standaard."
                : "More than one place. One standard."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Oryx werk vanuit ’n kantoor in Windhoek en is besig om by die Namibia Training Authority (NTA) as opleidingsverskaffer te registreer."
                : "Oryx operates an office in Windhoek and is pursuing training-provider registration with the Namibia Training Authority (NTA)."}
            </p>
          </div>

          <figure className="plate aspect-[16/9]">
            <SafeImage
              src={STORY_MEDIA.oryxPavilion}
              alt={
                af
                  ? "Lae kalksteen-woestynpaviljoen tussen Namibiese bosveld en sonverligte heuwels"
                  : "Low-slung limestone desert pavilion settled quietly within Namibian bushland and sunlit hills"
              }
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
        </div>
      </section>

      {/* The work, joined */}
      <section
        id="about-work"
        data-chapter={af ? "Die werk" : "The work"}
        className="on-paper-2 section-lg"
      >
        <div className="shell">
          <div className="max-w-2xl mb-12" data-reveal>
            <h2 className="h-section">
              {af
                ? "Navorsing, praktyk en ondernemings."
                : "Research, practice and ventures."}
            </h2>
            <p className="mt-4 text-[var(--ink)]">
              {af
                ? "Navorsing rig huidige werk. Ondernemings gee direkte ervaring van diens aan kliënte. Toekomstige leer bly apart van huidige praktyk totdat dit formeel goedgekeur is."
                : "Research informs current work. Ventures offer direct experience of serving customers. Future learning remains separate from current practice until formal approval."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="panel p-7 grid gap-3">
              <h3 className="h-sub">{af ? "Navorsing" : "Research"}</h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Uitvoerbaarheid, marknavorsing en praktiese ontwikkelingswerk."
                  : "Feasibility, market research and practical development work."}
              </p>
            </div>
            <div className="panel p-7 grid gap-3">
              <h3 className="h-sub">{af ? "Praktyk" : "Practice"}</h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Besigheidsadvies- en marknavorsingsopdragte, met omvang deur die Oryx-kantoor bevestig."
                  : "Business counselling and market-research engagements, scoped through the Oryx office."}
              </p>
            </div>
            <div className="panel p-7 grid gap-3">
              <h3 className="h-sub">{af ? "Ondernemings" : "Ventures"}</h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Bedrywighede waar diens, stelsels en besluite werklike kliënte ontmoet."
                  : "Operating companies where service, systems and decisions meet real customers."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What is true now vs Future registration */}
      <section
        id="about-development"
        data-chapter={af ? "Status en ontwikkeling" : "Working now"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-2 items-start">
          <div className="grid gap-6 content-start" data-reveal>
            <h2 className="h-section">{af ? "Werk nou" : "Working now"}</h2>

            <div className="grid gap-4">
              <div className="panel p-7 grid gap-1.5">
                <h3 className="h-sub">
                  {af ? "Die Eienaar se Lessenaars" : "Owner's Desk"}
                </h3>
                <p className="text-[var(--ink)] text-sm">
                  {af
                    ? "Werk een-tot-een deur prysbepaling, aanstelling of opstelling en stap uit met 'n skriftelike besluitrekord."
                    : "Work through pricing, hiring or setup one-on-one and leave with a written decision record."}
                </p>
              </div>
              <div className="panel p-7 grid gap-1.5">
                <h3 className="h-sub">
                  {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
                </h3>
                <p className="text-[var(--ink)] text-sm">
                  {af
                    ? "Uitvoerbaarheid, markgrootte, mededingernavorsing en roete-na-mark-werk vir Namibiese kontekste."
                    : "Feasibility, market sizing, competitor research and route-to-market work for Namibian contexts."}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 content-start" data-reveal>
            <div>
              <h2 className="h-section">
                {af ? "Toekomstige opleidingsentrum" : "Future training centre"}
              </h2>
              <p className="meta mt-1">
                {af ? "In registrasieproses by die NTA" : "In NTA registration process"}
              </p>
              <p className="text-[var(--ink)] mt-3 leading-relaxed">
                {af
                  ? "Oryx is tans besig om by die Namibia Training Authority (NTA) as opleidingsverskaffer te registreer. Geen openbare kampus is nog oop nie en geen klasgelddeposito’s word aanvaar voor registrasie bevestig is nie."
                  : "Oryx is currently pursuing training-provider registration with the Namibia Training Authority (NTA). No public campus is open yet and no tuition deposits are accepted before registration is confirmed."}
              </p>
            </div>

            <div className="panel p-7 grid gap-4">
              <figure className="plate aspect-[16/9] w-full">
                <SafeImage
                  src={STORY_MEDIA.oryxPavilion}
                  alt={
                    af
                      ? "Lae kalksteen-woestynpaviljoen tussen Namibiese bosveld en sonverligte heuwels"
                      : "Low-slung limestone desert pavilion set cleanly inside quiet Namibian bushland and sunlit hills"
                  }
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="img-aperture" aria-hidden="true" />
              </figure>
              <h3 className="h-sub">
                {af
                  ? "Untag Guest House, beplande terrein"
                  : "Untag Guest House, planned site"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Die Visit Namibia-gids lys Untag Guest House in Omatando Village, Oshana. Dit is ’n beplande terrein en bied nog geen kursusse aan nie."
                  : "The Visit Namibia directory lists Untag Guest House in Omatando Village, Oshana. It is a planned site with no courses open yet."}
              </p>
              <p className="meta mt-1">
                {af
                  ? "Gidstelefoon +264 81 351 8982. Nie ’n Oryx-kontaknommer nie."
                  : "Directory phone +264 81 351 8982. Not an Oryx contact line."}
              </p>
              <div className="flex flex-wrap gap-5 pt-2 text-sm">
                <a
                  href="https://namibiatourism.com.na/industry/operator-directory/untag-guest-house/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn--quiet"
                >
                  <span>
                    {af
                      ? "Bekyk Visit Namibia se gidsrekord"
                      : "View Visit Namibia directory record"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Untag%20Guest%20House%2C%20Omatando%20Village%2C%20Okatana-Onamutyi%20Road%2C%20Oshana%2C%20Namibia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn--quiet"
                >
                  <span>
                    {af
                      ? "Soek ligging in Google Maps"
                      : "Search location in Google Maps"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why the oryx & disclosures */}
      <section
        id="about-disclosures"
        data-chapter={af ? "Waarom die oriks" : "Why the oryx"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="grid gap-5 content-start" data-reveal>
            <h2 className="h-section">
              {af ? "Waarom die oriks" : "Why the oryx"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Die oriks in die instituut se merk dui op 'n wakker, afgemete teenwoordigheid op eie grond."
                : "The oryx in the institute's mark suggests an alert, measured presence on its own ground."}
            </p>
            <TiledMosaicPlate
              variant="right-focal"
              surface="paper"
              className="mt-2"
              focalSrc={STORY_MEDIA.founderFieldCampus}
              focalAlt={
                af
                  ? "Tangi Iigonda stap onder ’n sonverligte kalksteen-kolonnade in Namibië met ’n donker leerlêer"
                  : "Tangi Iigonda walking beneath a sunlit rammed-earth and sandstone colonnade in Namibia carrying a leather folio"
              }
              focalPosition="50% 18%"
              tiles={[
                { src: STORY_MEDIA.oryxTeamRoundtable, objectPosition: "50% 24%" },
                { src: STORY_MEDIA.oryxPracticeDesk, objectPosition: "50% 45%" },
              ]}
            />
          </div>

          <div className="faq-list">
            <div className="faq-item !bg-[var(--paper)]">
              <button
                id="about-claim-trigger"
                type="button"
                className="faq-trigger"
                aria-expanded={openClaim}
                aria-controls="about-claim-panel"
                onClick={() => setOpenClaim((v) => !v)}
              >
                <span>
                  {af
                    ? "Wat die instituut kan en nie kan beweer nie"
                    : "What the institute can and cannot claim"}
                </span>
                <span className="faq-sign" aria-hidden="true">
                  +
                </span>
              </button>
              {openClaim && (
                <div
                  id="about-claim-panel"
                  role="region"
                  aria-labelledby="about-claim-trigger"
                >
                  <p className="faq-a">
                    {af
                      ? "Oryx werk aan NTA-opleidingsverskafferregistrasie. Dit is nie geregistreer of geakkrediteer nie en beweer nie geakkrediteerde programme, NQF-krediete of 'n openbare kampus nie."
                      : "Oryx is working toward NTA training-provider registration. It is not registered or accredited and does not claim accredited programmes, NQF credits or a public campus."}
                  </p>
                </div>
              )}
            </div>
            <div className="faq-item !bg-[var(--paper)]">
              <button
                id="about-built-trigger"
                type="button"
                className="faq-trigger"
                aria-expanded={openBuilt}
                aria-controls="about-built-panel"
                onClick={() => setOpenBuilt((v) => !v)}
              >
                <span>
                  {af ? "Hoe die werk gebou word" : "How the work is built"}
                </span>
                <span className="faq-sign" aria-hidden="true">
                  +
                </span>
              </button>
              {openBuilt && (
                <div
                  id="about-built-panel"
                  role="region"
                  aria-labelledby="about-built-trigger"
                >
                  <p className="faq-a">
                    {af
                      ? "Oryx noem aktiewe medewerkers slegs waar die werk openbaar is. Tangison verskaf identiteit-, tegnologie- en leerplatformdienste ingevolge ooreenkoms. Die Corner Spa-projek is nou voltooi en Oryx Instituut verlaat die projek."
                      : "Oryx names active collaborators only where the work is public. Tangison provides identity, technology and learning-platform services under agreement. The Corner Spa project is now complete and Oryx Institute is exiting the project."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shell mt-14 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6" data-reveal>
          <div>
            <h2 className="h-sub">
              {af ? "Skryf aan die kantoor." : "Write to the office."}
            </h2>
            <p className="text-[var(--ink)] text-sm mt-1">
              {af
                ? "Skryf aan die Oryx-kantoor oor 'n vennootskap, program of vraag."
                : "For a partnership, programme or question, write to the Oryx office."}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${OFFICE_CONTACT.email}`} className="btn">
              {af ? "Skryf aan die kantoor" : "Write to the office"}
            </a>
            <a
              href={OFFICE_CONTACT.googleReviewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn--quiet self-center"
            >
              <span>
                {af ? "Laat 'n Google-resensie" : "Leave a Google review"}
              </span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
