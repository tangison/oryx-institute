import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/site/page-head";
import { getComparisonInstitution, comparisonInstitutions } from "@/lib/comparisons";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { schemaIds, site } from "@/lib/site";

const copy = {
  en: {
    eyebrow: "Public reference, no affiliation",
    role: "What the institution publicly presents",
    source: "Official public source",
    boundaryTitle: "How this relates to Oryx",
    boundary: "This is an independent reference page, not a partnership page. Oryx has no stated affiliation, endorsement, accreditation relationship or permission arrangement with this institution. Nothing here is an application route, programme catalogue, ranking or comparison of quality.",
    distinct: "Oryx’s work is distinct: venture-first research, practice and operating ventures. We are not currently registered as a training provider with the Namibia Training Authority, and we do not offer accredited programmes, qualifications, applications or enrolment.",
    status: "Read Oryx’s status",
    all: "All institutions",
    official: "Visit official source",
    currentTitle: "Keep it current",
    current: "Programmes, admissions, accreditation, fees, delivery and availability can change. Use the official institution source for current information.",
  },
  af: {
    eyebrow: "Openbare verwysing, geen affiliasie nie",
    role: "Wat die instelling openbaar aanbied",
    source: "Amptelike openbare bron",
    boundaryTitle: "Hoe dit met Oryx verband hou",
    boundary: "Dit is ’n onafhanklike verwysingsbladsy, nie ’n vennootskapsbladsy nie. Oryx het geen verklaarde affiliasie, endossement, akkreditasieverhouding of toestemmingsreëling met hierdie instelling nie. Niks hier is ’n aansoekroete, programkatalogus, ranglys of vergelyking van gehalte nie.",
    distinct: "Oryx se werk is afsonderlik: onderneming-eerste navorsing, praktyk en bedryfs-ondernemings. Ons is tans nie as ’n opleidingsverskaffer by die Namibia Training Authority geregistreer nie en bied nie geakkrediteerde programme, kwalifikasies, aansoeke of inskrywing aan nie.",
    status: "Lees Oryx se status",
    all: "Alle instellings",
    official: "Besoek amptelike bron",
    currentTitle: "Hou dit op datum",
    current: "Programme, toelating, akkreditasie, fooie, aanbieding en beskikbaarheid kan verander. Gebruik die amptelike instellingbron vir huidige inligting.",
  },
} as const;

export function generateStaticParams() {
  return comparisonInstitutions.map((institution) => ({ slug: institution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = langFromParams({ lang: rawLang });
  const institution = getComparisonInstitution(slug);
  if (!institution) return {};
  const description = lang === "af" ? institution.publicWorkAf : institution.publicWork;
  return pageMetadata({
    lang,
    path: `/institutions/${institution.slug}`,
    title: `${institution.name}: public reference`,
    description,
    socialTitle: `${institution.name}: public reference | Oryx Institute`,
    socialDescription: description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: institution.name },
  });
}

export default async function InstitutionReferencePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: rawLang, slug } = await params;
  const lang = langFromParams({ lang: rawLang });
  const institution = getComparisonInstitution(slug);
  if (!institution) notFound();
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const publicWork = lang === "af" ? institution.publicWorkAf : institution.publicWork;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${institution.name}: ${t.eyebrow}`,
    description: publicWork,
    url: `${site.url}${A(`/institutions/${institution.slug}`)}`,
    isPartOf: { "@id": schemaIds.website },
    about: { "@id": schemaIds.org },
    citation: institution.officialUrl,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead
        eyebrow={t.eyebrow}
        title={institution.name}
        imageSrc="/images/editorial/hero-namibia-horizon.jpg"
        imagePosition="58% 48%"
      >
        <p>{publicWork}</p>
      </PageHead>
      <div className="section pt-0" data-sc-act="flow">
        <div className="shell">
          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.role}</h2>
            <p className="lede">{publicWork}</p>
          </section>

          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.source}</h2>
            <div>
              <a href={institution.officialUrl} target="_blank" rel="noopener noreferrer" className="link-type text-lg">
                {lang === "af" ? institution.sourceLabelAf : institution.sourceLabel}
              </a>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{institution.officialUrl}</p>
            </div>
          </section>

          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.boundaryTitle}</h2>
            <div className="space-y-5">
              <p className="lede">{t.boundary}</p>
              <p className="text-[1.05rem] leading-8 text-[var(--muted)]">{t.distinct}</p>
              <Link href={A("/status")} className="link-type inline-block">{t.status}</Link>
            </div>
          </section>

          <section className="border-y border-[var(--rule)] py-9" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.currentTitle}</h2>
            <p className="mt-4 max-w-[70ch] text-[1.05rem] leading-8 text-[var(--muted)]">{t.current}</p>
          </section>

          <nav className="flex flex-wrap gap-x-7 gap-y-4 py-9" aria-label="Institution reference navigation">
            <Link href={A("/institutions")} className="link-type">← {t.all}</Link>
            <a href={institution.officialUrl} target="_blank" rel="noopener noreferrer" className="link-type">{t.official}</a>
          </nav>
        </div>
      </div>
    </>
  );
}
