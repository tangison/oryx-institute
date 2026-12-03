import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/page-head";
import { comparisonInstitutions } from "@/lib/comparisons";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { schemaIds, site } from "@/lib/site";

const copy = {
  en: {
    meta: {
      title: "A public thank-you",
      description: "Oryx Institute offers independent public thanks for visible contributions to Namibia’s higher education, research, business and vocational ecosystem.",
    },
    eyebrow: "Public recognition",
    title: "Thank you for\nbuilding the ground.",
    lede: "A small, independent recognition of institutions whose public work helps make Namibia’s education, research, business and vocational system more navigable.",
    opening: "Gratitude should be specific and truthful. This is not a claim of partnership, endorsement, permission, accreditation or affiliation. It is simply an acknowledgement that institutions can strengthen the ground on which people learn, work and build.",
    titleList: "For the public work made visible",
    verseLabel: "A word to hold",
    verse: "Let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    reference: "Galatians 6:9, King James Version (public domain)",
    closing: "Oryx’s own path is distinct. We are venture-first: research, practice and ventures that test work in real conditions. We remain separate from the institutions named here, and our future training-provider registration remains planned and unconfirmed.",
    status: "Read Oryx’s current status",
    references: "Read the institution references",
  },
  af: {
    meta: {
      title: "’n Openbare dankie",
      description: "Oryx Instituut bied onafhanklike openbare dank vir sigbare bydraes tot Namibië se hoëronderwys-, navorsings-, besigheids- en beroepsekosisteem.",
    },
    eyebrow: "Openbare erkenning",
    title: "Dankie dat julle\ndie grond bou.",
    lede: "’n Klein, onafhanklike erkenning van instellings wie se openbare werk Namibië se onderwys-, navorsings-, besigheids- en beroepstelsel meer begaanbaar maak.",
    opening: "Dankbaarheid behoort spesifiek en waarheidsgetrou te wees. Dit is nie ’n aanspraak op vennootskap, endossement, toestemming, akkreditasie of affiliasie nie. Dit is bloot ’n erkenning dat instellings die grond waarop mense leer, werk en bou, kan versterk.",
    titleList: "Vir die openbare werk wat sigbaar gemaak word",
    verseLabel: "’n Woord om vas te hou",
    verse: "Laat ons nie moeg word om goed te doen nie; want op die regte tyd sal ons maai as ons nie verslap nie.",
    reference: "Galasiërs 6:9, 1933/1953 Afrikaanse Vertaling (public domain)",
    closing: "Oryx se eie pad is afsonderlik. Ons is onderneming-eerste: navorsing, praktyk en ondernemings wat werk in werklike omstandighede toets. Ons bly apart van die instellings wat hier genoem word, en ons toekomstige registrasie as opleidingsverskaffer bly beplan en onbevestig.",
    status: "Lees Oryx se huidige status",
    references: "Lees die instellingverwysings",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const t = copy[lang];
  return pageMetadata({
    lang,
    path: "/thanks",
    title: t.meta.title,
    description: t.meta.description,
    socialTitle: `${t.meta.title} | Oryx Institute`,
    socialDescription: t.meta.description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: t.meta.title },
  });
}

export default async function ThanksPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t.meta.title,
    description: t.meta.description,
    url: `${site.url}${A("/thanks")}`,
    isPartOf: { "@id": schemaIds.website },
    about: { "@id": schemaIds.org },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead
        eyebrow={t.eyebrow}
        title={t.title}
        imageSrc="/images/editorial/hero-namibia-horizon.jpg"
        imagePosition="58% 48%"
      >
        <p>{t.lede}</p>
      </PageHead>
      <div className="section pt-0" data-sc-act="flow">
        <div className="shell">
          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">Oryx Institute</h2>
            <p className="lede">{t.opening}</p>
          </section>

          <section className="hair-t py-12" aria-labelledby="thanks-list-heading">
            <h2 id="thanks-list-heading" className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.titleList}</h2>
            <ol className="mt-7 divide-y divide-[var(--rule)]" data-sc-in data-sc-stagger="45">
              {comparisonInstitutions.map((institution) => (
                <li key={institution.slug} className="grid gap-5 py-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-8">
                  <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.1vw,2.2rem)] leading-[1.12] tracking-[-0.035em]">
                    <Link href={A(`/institutions/${institution.slug}`)} className="transition-opacity hover:opacity-70">{institution.name}</Link>
                  </h3>
                  <p className="text-[1.05rem] leading-8 text-[var(--muted)]">{lang === "af" ? institution.thanksAf : institution.thanks}</p>
                </li>
              ))}
            </ol>
          </section>

          <aside className="border-y border-[var(--ink)] py-10 text-center" data-sc-in>
            <h2 className="font-serif text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.15] tracking-[-0.02em] text-ink">{t.verseLabel}</h2>
            <blockquote className="mx-auto mt-5 max-w-[26ch] pb-1 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,4.15rem)] leading-[1.12] tracking-[-0.045em]">“{t.verse}”</blockquote>
            <p className="mt-5 text-sm text-[var(--muted)]">{t.reference}</p>
          </aside>

          <section className="grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <h2 className="font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-ink">Oryx</h2>
            <div>
              <p className="lede">{t.closing}</p>
              <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
                <Link href={A("/status")} className="link-type">{t.status}</Link>
                <Link href={A("/institutions")} className="link-type">{t.references}</Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
