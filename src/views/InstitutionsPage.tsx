"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { INSTITUTIONS } from "../data/site";
import { STORY_MEDIA } from "../lib/media";

export function InstitutionsPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const list = INSTITUTIONS[locale];

  return (
    <div>
      <PageHead
        title={
          af
            ? "Verskillende instellings. Verskillende werk."
            : "Different institutions. Different work."
        }
        standfirst={
          af
            ? "'n Brongebaseerde gids tot vyf gevestigde Namibiese onderwys- en opleidingsinstellings, en 'n duidelike weergawe van Oryx se huidige status."
            : "A source-led guide to five established Namibian education and training institutions, and a clear account of Oryx's current position."
        }
      />

      <section
        id="institutions-purpose"
        data-chapter={af ? "Doel" : "Purpose"}
        className="on-paper section"
      >
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center">
          <div className="max-w-3xl">
            <h2 className="h-section mb-4">
              {af ? "Waarom hierdie bladsy bestaan" : "Why this page exists"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Mense wat na 'n universiteit, uitvoerende program, tegniese ambagsroete of navorsings-en-ondernemingspraktyk soek, verdien duidelike onderskeidings. Hierdie bladsye erken openbare bydraes tot Namibië se onderwysekosisteem. Dit is nie vergelykings van gehalte, ranglyste, resensies of toelatingsadvies nie."
                : "People looking for a university, executive programme, technical trade route or a research-and-venture practice deserve clear distinctions. These pages acknowledge public contributions in Namibia's education ecosystem. They are not comparisons of quality, rankings, reviews or admissions advice."}
            </p>
          </div>
          <figure className="plate aspect-[4/3]">
            <SafeImage
              src={STORY_MEDIA.namibiaHorizonCollage}
              alt={
                af
                  ? "Namibiese horisoncollage op geskeurde oker-, seruleum- en roompapier"
                  : "Namibian horizon collage composed on torn ochre, cerulean and warm cream archive paper"
              }
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
        </div>
      </section>

      <section
        id="institutions-list"
        data-chapter={af ? "Vyf instellings" : "Reference points"}
        className="on-paper-2 section"
      >
        <div className="shell">
          <h2 className="h-section mb-8">
            {af ? "Vyf openbare verwysingspunte" : "Five public reference points"}
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal>
            {list.map((inst) => (
              <article
                key={inst.slug}
                className="panel p-7 flex flex-col justify-between gap-6"
              >
                <div className="grid gap-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="h-sub">{inst.name}</h3>
                    <span className="meta shrink-0">{inst.code}</span>
                  </div>
                  <p className="text-[var(--ink)] text-sm leading-relaxed">
                    {inst.summary}
                  </p>
                </div>
                <div>
                  <AppLink
                    href={`${prefix}/institutions/${inst.slug}`}
                    className="btn--quiet"
                  >
                    <span>
                      {af ? "Lees die verwysing" : "Read the reference"}
                    </span>
                    <span className="arr" aria-hidden="true">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </span>
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="institutions-oryx"
        data-chapter={af ? "Oryx se plek" : "Oryx's place"}
        className="on-paper section"
      >
        <div className="shell max-w-3xl grid gap-5">
          <h2 className="h-section">
            {af ? "Oryx se huidige plek" : "Oryx's current place"}
          </h2>
          <p className="text-[var(--ink)] leading-relaxed">
            {af
              ? "Oryx is onderneming-eerste. Ons doen navorsing en praktykwerk, en bedryf ondernemings om daardie werk in werklike omstandighede te toets. Ons is nie 'n universiteit, 'n kollege, NIMT, NBS, UNAM, NUST of IUM nie. Oryx is nie as 'n opleidingsverskaffer by die Namibia Training Authority geregistreer nie en bied nie geakkrediteerde programme, kwalifikasies, aansoeke of inskrywing aan nie."
              : "Oryx is venture-first. We conduct research and practice work, and operate ventures to test that work in real conditions. We are not a university, a college, NIMT, NBS, UNAM, NUST or IUM. Oryx is not registered as a training provider with the Namibia Training Authority and does not offer accredited programmes, qualifications, applications or enrolment."}
          </p>
          <div className="flex flex-wrap gap-6 pt-2">
            <AppLink href={`${prefix}/status`} className="btn--quiet">
              <span>
                {af ? "Lees institusionele status" : "Read institutional status"}
              </span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
            </AppLink>
            <AppLink href={`${prefix}/thanks`} className="btn--quiet">
              <span>
                {af ? "Lees die openbare dankie" : "Read the public thank-you"}
              </span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
            </AppLink>
          </div>
          <p className="meta pt-4">
            {af
              ? "Raadpleeg die betrokke instelling vir amptelike programme, toelatingsvereistes, fooie, aansoeke, akkreditasie en beskikbaarheid."
              : "For official programmes, entry requirements, fees, applications, accreditation and availability, consult the relevant institution."}
          </p>
        </div>
      </section>
    </div>
  );
}
