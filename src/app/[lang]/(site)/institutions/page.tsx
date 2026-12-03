import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/page-head";
import { RouteArrowIcon } from "@/components/site/glyphs";
import { comparisonInstitutions } from "@/lib/comparisons";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { schemaIds, site } from "@/lib/site";

const copy = {
  en: {
    meta: {
      title: "Namibian education routes",
      description: "A respectful orientation to selected Namibian university, business-education and vocational-training institutions, alongside Oryx Institute’s distinct venture-first work.",
    },
    eyebrow: "Orientation, not affiliation",
    title: "Different institutions.\nDifferent work.",
    lede: "A source-led guide to five established Namibian education and training institutions - and a clear account of where Oryx currently stands.",
    contextTitle: "Why this page exists",
    context: "People looking for a university, executive programme, technical trade route or a research-and-venture practice deserve clear distinctions. These pages acknowledge public contributions in Namibia’s education ecosystem. They are not comparisons of quality, rankings, reviews or admissions advice.",
    cardsTitle: "Five public reference points",
    learn: "Read the reference",
    boundaryTitle: "Oryx’s current place",
    boundary: "Oryx is venture-first. We conduct research and practice work, and operate ventures to test that work in real conditions. We are not a university, a college, NIMT, NBS, UNAM, NUST or IUM. Oryx is not currently registered as a training provider with the Namibia Training Authority and does not offer accredited programmes, qualifications, applications or enrolment.",
    status: "Read institutional status",
    thanks: "Read the public thank-you",
    note: "For official programmes, entry requirements, fees, applications, accreditation and current availability, consult the relevant institution directly.",
  },
  af: {
    meta: {
      title: "Namibiese onderwysroetes",
      description: "’n Respekvolle oriëntering tot uitgesoekte Namibiese universiteits-, besigheidsopleidings- en beroepsopleidingsinstellings, langs Oryx Instituut se afsonderlike onderneming-eerste werk.",
    },
    eyebrow: "Oriëntering, nie affiliasie nie",
    title: "Verskillende instellings.\nVerskillende werk.",
    lede: "’n Brongebaseerde gids tot vyf gevestigde Namibiese onderwys- en opleidingsinstellings - en ’n duidelike weergawe van waar Oryx tans staan.",
    contextTitle: "Waarom hierdie bladsy bestaan",
    context: "Mense wat na ’n universiteit, uitvoerende program, tegniese ambagsroete of navorsings-en-ondernemingspraktyk soek, verdien duidelike onderskeidings. Hierdie bladsye erken openbare bydraes tot Namibië se onderwysekosisteem. Dit is nie vergelykings van gehalte, ranglyste, resensies of toelatingsadvies nie.",
    cardsTitle: "Vyf openbare verwysingspunte",
    learn: "Lees die verwysing",
    boundaryTitle: "Oryx se huidige plek",
    boundary: "Oryx is onderneming-eerste. Ons doen navorsing en praktykwerk, en bedryf ondernemings om daardie werk in werklike omstandighede te toets. Ons is nie ’n universiteit, ’n kollege, NIMT, NBS, UNAM, NUST of IUM nie. Oryx is nie tans as ’n opleidingsverskaffer by die Namibia Training Authority geregistreer nie en bied nie geakkrediteerde programme, kwalifikasies, aansoeke of inskrywing aan nie.",
    status: "Lees institusionele status",
    thanks: "Lees die openbare dankie",
    note: "Raadpleeg die betrokke instelling direk vir amptelike programme, toelatingsvereistes, fooie, aansoeke, akkreditasie en huidige beskikbaarheid.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const t = copy[lang];
  return pageMetadata({
    lang,
    path: "/institutions",
    title: t.meta.title,
    description: t.meta.description,
    socialTitle: `${t.meta.title} | Oryx Institute`,
    socialDescription: t.meta.description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: t.meta.title },
  });
}

export default async function InstitutionsPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.meta.title,
    description: t.meta.description,
    url: `${site.url}${A("/institutions")}`,
    isPartOf: { "@id": schemaIds.website },
    about: { "@id": schemaIds.org },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead eyebrow={t.eyebrow} title={t.title}>
        <p>{t.lede}</p>
      </PageHead>

      <div className="section pt-0" data-sc-act="flow">
        <div className="shell">
          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.contextTitle}</h2>
            <p className="lede">{t.context}</p>
          </section>

          <section className="hair-t py-12" aria-labelledby="institution-list-heading">
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink" id="institution-list-heading">{t.cardsTitle}</h2>
            <div className="mt-7 grid gap-px overflow-hidden border border-[var(--rule)] bg-[var(--rule)] md:grid-cols-2" data-sc-in data-sc-stagger="55">
              {comparisonInstitutions.map((institution) => (
                <Link key={institution.slug} href={A(`/institutions/${institution.slug}`)} className="group bg-[var(--paper)] p-7 transition-colors hover:bg-[var(--paper-2)] md:p-8">
                  <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.65rem,2.3vw,2.4rem)] leading-[1.12] tracking-[-0.04em]">
                    {institution.name}{" "}
                    <span className="text-base font-sans font-normal tracking-normal text-[var(--muted)]">({institution.slug.toUpperCase()})</span>
                  </h3>
                  <p className="mt-5 max-w-[50ch] text-[1rem] leading-7 text-[var(--muted)]">{lang === "af" ? institution.publicWorkAf : institution.publicWork}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.12em] group-hover:gap-3">
                    {t.learn} <RouteArrowIcon className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.boundaryTitle}</h2>
            <div>
              <p className="lede">{t.boundary}</p>
              <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
                <Link href={A("/status")} className="link-type">{t.status} <span aria-hidden="true">→</span></Link>
                <Link href={A("/thanks")} className="link-type">{t.thanks} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </section>

          <p className="border-t border-[var(--rule)] py-7 text-sm leading-6 text-[var(--muted)]" data-sc-in>{t.note}</p>
        </div>
      </div>
    </>
  );
}
