"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT, RESEARCH_NOTES } from "../data/site";
import { SafeImage } from "../components/SafeImage";
import { STORY_MEDIA } from "../lib/media";

export function ResearchPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      {/* Opening research hero & triptych */}
      <section className="page-head">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center">
          <div className="page-head__inner">
            <h1 className="h-display">
              {af ? "Navorsing op Namibiese bewyse." : "Research on primary evidence."}
            </h1>
            <p className="body-lg measure mt-5 text-[var(--ink)]">
              {af
                ? "Versoek Namibiese markstudies of lees ons gepubliseerde navorsingsnotas met elke bron vermeld."
                : "Commission Namibian market-research studies or read our open research notes with every source named."}
            </p>
            <div className="mt-7">
              <AppLink
                href={`${prefix}/apply?interest=market-rd`}
                className="btn--quiet"
              >
                <span>
                  {af
                    ? "Bespreek 'n Marknavorsingsopdrag"
                    : "Scope a Market R&D study"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-5">
            <figure className="plate aspect-[4/5]">
              <SafeImage
                src={STORY_MEDIA.studentMarketFieldwork}
                alt={
                  af
                    ? "Twee jong Namibiese studentenavorsers wat onderhoude met 'n winkeleienaar in Windhoek voer op geskeurde seruleum- en ruitjespapier"
                    : "Two Namibian student researchers interviewing a shopkeeper on a sunlit Windhoek street beside torn cerulean paper and ochre sun disc"
                }
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="img-aperture" aria-hidden="true" />
            </figure>
            <figure className="plate aspect-[4/5]">
              <SafeImage
                src={STORY_MEDIA.oryxFieldSurvey}
                alt={
                  af
                    ? "Veldnotaboek en mineraalklip op 'n vensterbank wat oor die Namibiese berge uitkyk"
                    : "Bound field survey notebook and rounded stone resting on a concrete sill overlooking Namibian desert peaks"
                }
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="img-aperture" aria-hidden="true" />
            </figure>
          </div>
        </div>
      </section>

      {/* Market research scope & method */}
      <section
        id="research-scope"
        data-chapter={af ? "Omvang" : "Market R&D"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af
                ? "Marknavorsing vir 'n duidelike besluit."
                : "Market research built for a real decision."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Uitvoerbaarheidstudies, markgrootte, mededingernavorsing en roete-na-mark-werk vir Namibiese kontekste. Die Oryx-kantoor stem die omvang en tydlyn ooreen vir elke opdrag."
                : "Commission feasibility studies, demand sizing, competitor benchmarks and route-to-market reads tailored to Namibian ground. The Oryx office agrees scope and fee for each study before starting."}
            </p>
            <div className="pt-2">
              <AppLink
                href={`${prefix}/apply?interest=market-rd`}
                className="btn--quiet"
              >
                <span>
                  {af
                    ? "Vra navorsingsomvang en fooie aan"
                    : "Request research scope and fees"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="panel p-6 border-t-2 border-[var(--cerulean)]" data-reveal>
              <h3 className="h-sub mb-3">
                {af ? "1. Die vraag" : "1. The decision question"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Ons skryf die presiese besigheidsbesluit neer voordat ons 'n navorsingsmetode kies."
                  : "We write down the exact decision question before selecting a research method."}
              </p>
            </div>
            <div className="panel p-6 border-t-2 border-[var(--sage)]" data-reveal>
              <h3 className="h-sub mb-3">
                {af ? "2. Die bewyse" : "2. Primary evidence"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Ons versamel primêre Namibiese markseine saam met verifieerbare statistiese bronne."
                  : "We gather primary Namibian market signals alongside verifiable statistical records."}
              </p>
            </div>
            <div className="panel p-6 border-t-2 border-[var(--ochre)]" data-reveal>
              <h3 className="h-sub mb-3">
                {af ? "3. Die verslag" : "3. The decision brief"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Jy ontvang brongebaseerde bevindinge en duidelike opsies wat vir jou volgende skuif opgestel is."
                  : "You receive sourced findings and clear options formatted around your next move."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Field notes plate + Research material */}
      <section
        id="research-material"
        data-chapter={af ? "Materiaal" : "Research material"}
        className="on-sage-tint section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center">
          <figure className="plate aspect-[4/3]">
            <SafeImage
              src={STORY_MEDIA.skeletonCoastShipwreck}
              alt={
                af
                  ? "Skedelkus-skip en argitektoniese fasade op warm roompapier met geskeurde oker"
                  : "Skeleton Coast maritime survey paired with architectural elevations on warm cream paper and ochre"
              }
              className="w-full h-full object-cover"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
          <div className="grid gap-7" data-reveal>
            <h2 className="h-section">
              {af ? "Navorsingsmateriaal" : "Research material"}
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="grid gap-2">
                <h3 className="h-sub">{af ? "Notas" : "Notes"}</h3>
                <p className="text-[var(--ink)] text-sm leading-relaxed">
                  {af
                    ? "Gepubliseerde notas wys hoe die werk gedoen is en noem die bronne agter elke syfer."
                    : "Published notes show how the work was done and name the sources behind each figure."}
                </p>
              </div>
              <div className="grid gap-2">
                <h3 className="h-sub">{af ? "Veldwerk" : "Fieldwork"}</h3>
                <p className="text-[var(--ink)] text-sm leading-relaxed">
                  {af
                    ? "Veldwerkverslae word gepubliseer namate sektoropdragte afgehandel word. Intussen dokumenteer die vier gepubliseerde navorsingsnotas hieronder hul primêre bronne."
                    : "Fieldwork briefs are published as sector engagements conclude. Meanwhile, the four research notes below document their primary sources."}
                </p>
              </div>
              <div className="grid gap-2">
                <h3 className="h-sub">{af ? "Referate" : "Papers"}</h3>
                <p className="text-[var(--ink)] text-sm leading-relaxed">
                  {af
                    ? "Aangehaalde referate sal gepubliseer word namate die navorsingsprogram dit lewer."
                    : "Cited papers will be published as the research programme produces them."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming soon publication */}
      <section className="on-paper section">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af
                ? "'n Nuwe Oryx-publikasie kom."
                : "A new Oryx publication."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Ons werk nou daaraan. Die formaat en eerste vrystelling sal hier aangekondig word sodra dit gereed is."
                : "We are working on it now. Its format and first release will be announced here once ready."}
            </p>
            <p className="meta">{af ? "Status: Binnekort" : "Status: Forthcoming"}</p>
          </div>
          <figure className="plate aspect-[4/3]">
            <SafeImage
              src={STORY_MEDIA.oryxMonographFolio}
              alt={
                af
                  ? "Handgebinde roomkleurige navorsingsmonografie met 'n maroen lint op kalksteen"
                  : "Hand-stitched cream monograph folio with deep maroon ribbon resting on sunlit limestone"
              }
              className="w-full h-full object-cover"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
        </div>
      </section>

      {/* Research Notes 1 - 4 */}
      <section
        id="notes"
        data-chapter={af ? "Navorsingsnotas" : "Research Notes"}
        className="on-paper-2 section-lg"
      >
        <div className="shell">
          <p className="mb-12 measure text-[var(--ink)]" data-reveal>
            {af
              ? "Die notas hieronder word in Engels gepubliseer. Elke nota identifiseer sy bronne en bied 'n roete om 'n regstelling aan te meld."
              : "The notes below are published in English. Each identifies its sources and provides a route to report a correction."}
          </p>

          <div className="grid gap-10">
            {RESEARCH_NOTES.map((note) => (
              <article
                key={note.id}
                data-reveal
                className="panel p-7 md:p-10 grid gap-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-16"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--maroon-ink)]">
                    {note.number}
                  </p>
                  <p className="meta mt-1 tnum">{note.year}</p>
                  <a
                    href={`mailto:${OFFICE_CONTACT.email}?subject=${encodeURIComponent(
                      "Research note correction"
                    )}`}
                    className="link-type meta mt-5 inline-block"
                  >
                    {af ? "Rapporteer 'n fout" : "Report an error"}
                  </a>
                </div>

                <div className="min-w-0">
                  <h2 className="h-section max-w-[28ch]">{note.title}</h2>
                  <p className="lede measure mt-5">{note.lede}</p>
                  <div className="article mt-7">
                    {note.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                  {note.sources.length > 0 && (
                    <div className="mt-7 pt-5 border-t border-[var(--line)]">
                      <p className="meta mb-3">
                        {af ? "Primêre bronne" : "Underlying sources"}
                      </p>
                      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {note.sources.map((source) => {
                          const isExternal = source.url.startsWith("http");
                          return (
                            <li key={source.url}>
                              {isExternal ? (
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="link-type inline-flex items-center gap-1.5"
                                >
                                  <span>{source.label}</span>
                                  <ExternalLink
                                    className="w-3.5 h-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : (
                                <AppLink
                                  href={`${prefix}${source.url}`}
                                  className="link-type inline-flex items-center gap-1.5"
                                >
                                  <span>{source.label}</span>
                                </AppLink>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Disclosed relationships */}
          <div className="mt-16 grid gap-8" data-reveal>
            <p className="text-[var(--ink)]">
              {af
                ? "Tegniese en ondernemingverhoudings word genoem vir die werk wat dit ondersteun."
                : "Technical and venture collaborations are named for the work they support."}
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="panel p-7 grid gap-2">
                <h3 className="h-sub">Tangison Technologies</h3>
                <p className="text-[var(--ink)] text-sm">
                  {af
                    ? "Samewerking vir identiteit-, tegnologie- en leerplatformdienste ingevolge ooreenkoms."
                    : "Collaboration covering identity, technology and learning-platform services under agreement."}
                </p>
              </div>
              <div className="panel p-7 grid gap-2">
                <h3 className="h-sub">Mendozer</h3>
                <p className="text-[var(--ink)] text-sm">
                  {af
                    ? "Samewerking vir bedryfsverhouding met Corner Spa."
                    : "Collaboration covering the Corner Spa operating relationship."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research office CTA band */}
      <section
        id="research-office"
        data-chapter={af ? "Navorsingskantoor" : "Research office"}
        className="on-paper section-lg"
      >
        <div className="shell">
          <div
            className="glass-panel p-8 sm:p-12 lg:p-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
            data-reveal
          >
            <div className="grid gap-4">
              <h2 className="h-section">
                {af
                  ? "Stel jou markvraag op toets."
                  : "Put a real market question to the test."}
              </h2>
              <p className="body-lg measure text-[var(--ink)]">
                {af
                  ? "Stuur jou uitvoerbaarheids-, markgrootte- of mededingervraag aan die Oryx-kantoor. Ons bevestig omvang, bronmetode en fooie voordat enige werk begin."
                  : "Send your feasibility, demand-sizing or competitor question to the Oryx office. We confirm scope, sources and fees before any work starts."}
              </p>
            </div>
            <div className="shrink-0">
              <AppLink href={`${prefix}/apply?interest=market-rd`} className="btn">
                {af ? "Stel Marknavorsingsnavraag op" : "Draft Market R&D enquiry"}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
