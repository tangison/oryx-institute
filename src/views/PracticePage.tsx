"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { HumanGlobeOverlay } from "../components/HumanGlobeOverlay";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT } from "../data/site";
import { STORY_MEDIA } from "../lib/media";

export function PracticePage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <PageHead
        title={af ? "Praktyk." : "Practice."}
        standfirst={
          af
            ? "Besigheidsadvies en Namibiese marknavorsing met vaste omvang en skriftelike uitkomste."
            : "Business counsel and Namibian market research with agreed scope and written output."
        }
      >
        <p className="meta mt-4">
          {af ? "Laas hersien: Desember 2026" : "Last reviewed: December 2026"}
        </p>
      </PageHead>

      {/* What the practice runs */}
      <section
        id="practice-offers"
        data-chapter={af ? "Praktyk" : "Active services"}
        className="on-paper section"
      >
        <div className="shell">
          <h2 className="h-section mb-10" data-reveal>
            {af ? "Wat die praktyk vandag bedryf." : "What the practice runs today."}
          </h2>

          <figure className="plate aspect-[16/7] w-full mb-10" data-reveal>
            <SafeImage
              src={STORY_MEDIA.oryxPracticeDesk}
              alt={
                af
                  ? "Skoon argitektoniese studiolessenaar met ’n oop notaboek voor die sonverligte Namibiese berge"
                  : "Clean sunlit architectural desk with open notebook overlooking quiet Namibian desert hills"
              }
              className="w-full h-full object-cover"
              loading="eager"
            />
          </figure>

          <div className="offers">
            <div className="offer">
              <div className="offer-main">
                <h3 className="offer-name">
                  {af ? "Die Eienaar se Lessenaars" : "Owner’s Desk"}
                </h3>
                <p className="offer-line">
                  {af
                    ? "Een-tot-een besigheidsadvies. Jy verlaat die sessie met 'n skriftelike besluitrekord."
                    : "One-on-one business counselling. You leave each session with a written decision record."}
                </p>
                <p className="text-[var(--ink)] text-sm leading-relaxed mt-1">
                  {af
                    ? "Vir Namibiese eienaars wat oor aanstelling, pryse of registrasie besluit."
                    : "For Namibian owners deciding on hiring, pricing, or registration."}
                </p>
                <p className="meta">
                  {af ? "Praktykafdeling" : "Practice division"}
                </p>
              </div>
              <div className="pt-2">
                <AppLink
                  href={`${prefix}/apply?interest=owners-desk`}
                  className="btn--quiet"
                >
                  <span>
                    {af
                      ? "Vra Eienaarslessenaar-omvang aan"
                      : "Request Owner’s Desk scope"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
              </div>
            </div>

            <div className="offer">
              <div className="offer-main">
                <h3 className="offer-name">
                  {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
                </h3>
                <p className="offer-line">
                  {af
                    ? "Uitvoerbaarheid, markgrootte en mededingernavorsing in Namibië."
                    : "Feasibility, demand sizing, and competitor research in Namibia."}
                </p>
                <p className="text-[var(--ink)] text-sm leading-relaxed mt-1">
                  {af
                    ? "Ons bevestig metode, tydlyn en fooi voor veldwerk begin."
                    : "We confirm method, timeline, and fee before fieldwork starts."}
                </p>
                <p className="meta">
                  {af ? "Navorsingsafdeling" : "Research division"}
                </p>
              </div>
              <div className="pt-2">
                <AppLink
                  href={`${prefix}/apply?interest=market-rd`}
                  className="btn--quiet"
                >
                  <span>
                    {af
                      ? "Stel 'n Marknavorsingsopdrag op"
                      : "Scope a Market R&D study"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the work is kept */}
      <section
        id="practice-record"
        data-chapter={af ? "Hoe die werk gehou word" : "How the record stays clear"}
        className="on-paper-2 section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center">
          <figure className="plate aspect-[4/3]">
            <SafeImage
              src={STORY_MEDIA.founderOwnersDesk}
              alt={
                af
                  ? "Tangi Iigonda bespreek skriftelike prys- en besluitnotas met ’n Namibiese sake-eienaar by ’n eikehouttafel"
                  : "Tangi Iigonda reviewing pricing tables and a linen notebook across an oak desk with a Namibian business owner"
              }
              className="w-full h-full object-cover object-top"
            />
            <HumanGlobeOverlay variant="landscape" />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
          <div className="grid gap-5" data-reveal>
            <h2 className="h-section">
              {af ? "Hoe elke opdrag gelewer word" : "How we deliver every commission"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Elke opdrag eindig met ’n skriftelike rekord of brongebaseerde verslag. Ons kwoteer vooraf in Namibiese dollar voordat werk begin."
                : "Every brief ends with a written record or sourced report. We quote a flat fee in Namibian dollars before work starts."}
            </p>
            <div className="panel p-6 grid gap-2.5 text-sm">
              <p className="font-semibold text-[var(--ink)]">
                {af ? "Fooibasis en reaksietyd" : "Fee basis and reply time"}
              </p>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Fooie hang af van die besluit, streke en onderhoude. Kantoorure is Maandag tot Vrydag, 08:00 tot 17:00 CAT, met antwoord binne 2 werksdae."
                  : "Fees depend on scope, regions, and interviews. Hours are Monday to Friday, 08:00 to 17:00 CAT, with replies within 2 working days."}
              </p>
              <div className="pt-1">
                <a
                  href="/downloads/oryx-sample-decision-record.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  {af
                    ? "Voorbeeld-PDF, 2 bladsye"
                    : "Sample PDF, 2 pages"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where the practice stands */}
      <section
        id="practice-status"
        data-chapter={af ? "Status" : "Regulatory status"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center">
          <div className="grid gap-5" data-reveal>
            <h2 className="h-section">
              {af ? "Waar die praktyk staan" : "Where the practice stands"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Vandag bied Oryx slegs advies en marknavorsing aan. Kursusse open eers na NTA-registrasie."
                : "Today Oryx offers counsel and market research only. Courses open after NTA registration."}
            </p>
            <div className="flex flex-wrap gap-4 pt-3">
              <AppLink href={`${prefix}/apply`} className="btn">
                {af
                  ? "Kry jou omvang en NAD-kwotasie"
                  : "Get your scope and NAD quote"}
              </AppLink>
              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                className="btn btn--outline"
              >
                {af ? "Skryf direk aan die kantoor" : "Email the office directly"}
              </a>
              <AppLink
                href={`${prefix}/faq`}
                className="btn--quiet self-center"
              >
                <span>{af ? "Lees gereelde vrae" : "Read common questions"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <figure className="plate-fig aspect-[3/4] max-w-md w-full lg:justify-self-end">
            <SafeImage
              src={STORY_MEDIA.oryxMinimalArch}
              alt={
                af
                  ? "Ultra-minimalistiese kalksteenboog wat uitkyk na 'n oop bleek Namibiese hemel"
                  : "Ultra-minimalist desert limestone arch opening cleanly onto clear pale sky"
              }
              className="w-full h-full object-cover"
              loading="eager"
            />
          </figure>
        </div>
      </section>
    </div>
  );
}
