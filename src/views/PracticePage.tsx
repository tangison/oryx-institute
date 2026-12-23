"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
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
            ? "Een-tot-een besigheidsadvies en Namibiese marknavorsing met ooreengekome omvang, bevestigde fooie en skriftelike uitkomste."
            : "One-on-one business counsel and Namibian market research with an agreed scope, confirmed fees and written deliverables."
        }
      />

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

          <div className="offers">
            <div className="offer border-t-2 border-[var(--terracotta)]">
              <div className="offer-main">
                <h3 className="offer-name">
                  {af ? "Die Eienaar se Lessenaars" : "Owner's Desk"}
                </h3>
                <p className="offer-line">
                  {af
                    ? "Een-tot-een besigheidsadvies. Jy verlaat die sessie met 'n skriftelike besluitrekord."
                    : "One-on-one business counselling. You leave each session with a written decision record."}
                </p>
                <p className="text-[var(--ink)] text-sm leading-relaxed mt-1">
                  {af
                    ? "Vir Namibiese eienaars wat 'n duidelike besluit oor stigting, registrasie, aanstelling, prysbepaling, aanpassing of afsluiting benodig. Die Oryx-kantoor stem vooraf die omvang ooreen en lewer 'n getekende rekord van jou besluit."
                    : "For Namibian business owners making decisions on launching, registering, hiring, pricing, pivoting or closing. We confirm your scope upfront through the Oryx office and deliver a written record of every agreed step."}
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
                      : "Request Owner's Desk scope"}
                  </span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
              </div>
            </div>

            <div className="offer border-t-2 border-[var(--sage)]">
              <div className="offer-main">
                <h3 className="offer-name">
                  {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
                </h3>
                <p className="offer-line">
                  {af
                    ? "Uitvoerbaarheid, markgrootte, mededingervergelykings en roete-na-mark op Namibiese grond."
                    : "Feasibility, demand sizing, competitor reads and route-to-market analysis gathered in Namibia."}
                </p>
                <p className="text-[var(--ink)] text-sm leading-relaxed mt-1">
                  {af
                    ? "Primêre uitvoerbaarheidstudies, markgroottebepaling en mededingerontleding vir Namibiese besigheidsplanne. Die Oryx-kantoor bevestig metode, tydlyn en fooie vir elke opdrag voordat navorsing begin."
                    : "Commission primary feasibility studies, market sizing and competitor analysis built for Namibian buyers. The Oryx office agrees the exact method, timeline and fee for each study before fieldwork begins."}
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
              src={STORY_MEDIA.counselRoundtableStudy}
              alt={
                af
                  ? "Twee Namibiese sake-eienaars wat finansiële notas oor 'n houttafel bespreek met geskeurde terracotta-papier"
                  : "Two Namibian business founders reviewing pricing sheets across a wooden table framed in torn terracotta and blueprint grid paper"
              }
              className="w-full h-full object-cover"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
          <div className="grid gap-5" data-reveal>
            <h2 className="h-section">
              {af ? "Hoe elke opdrag gelewer word" : "How we deliver every commission"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Elke adviessessie eindig met 'n skriftelike rekord van jou besluit en die volgende stap. Marknavorsingsopdragte lewer aangehaalde bevindinge, duidelike opsies en die besluitmaatstawwe wat jy nodig het. Alle kwotasies word vooraf in Namibiese dollar (N$) met vaste lewerbares skriftelik bevestig voordat werk begin."
                : "Every counselling session ends with a written record of your decision and immediate next step. Market research commissions end with sourced findings, ranked options and clear criteria for your move. Written quotations in Namibian dollars (NAD), scope limits and delivery dates are confirmed upfront before any mandate begins."}
            </p>
            <div className="panel p-6 grid gap-2.5 text-sm">
              <p className="font-semibold text-[var(--ink)]">
                {af ? "Fooibasis en reaksietyd" : "Fee basis & reply timing"}
              </p>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Fooie word per opdrag in NAD vasgestel op grond van die aantal besluite, streke en veldwerkonderhoude wat nodig is. Geen vaste tarieflys word gepubliseer voordat ons finale skedule bevestig is nie. Kantoorure: Ma–Vr 08:00–17:00 CAT; skriftelike antwoorde binne 2 werksdae, met geen verpligting nadat jy die kwotasie ontvang het nie."
                  : "Fees are quoted flat per commission in NAD based on decision complexity, Namibia regions covered, and primary interview count. Fixed starting bands will publish once our final fee schedule is confirmed. Office hours: Mon–Fri 08:00–17:00 CAT; written replies within 2 working days, with zero obligation after reading your quote."}
              </p>
              <div className="pt-1">
                <a
                  href="/downloads/oryx-sample-decision-record.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                >
                  {af
                    ? "Bekyk geanonimiseerde voorbeeld-PDF (2 bl.)"
                    : "Preview anonymized sample PDF (2 pages)"}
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
                ? "Vandag werk die praktyk slegs op fooi-vir-diens besigheidsadvies en marknavorsing. Oryx werk gelyklopend aan NTA-opleidingsverskafferregistrasie. Formele beroepskursusse open eers nadat goedkeurings formeel bevestig is."
                : "Today the practice operates strictly on fee-for-service business counsel and market research. In parallel, Oryx is working toward NTA training-provider registration. Formal vocational courses publish only after regulatory approvals are confirmed."}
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
