import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/site/page-head";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { schemaIds, site } from "@/lib/site";

const copy = {
  en: {
    meta: {
      title: "Tangi | Founder",
      description: "Tangi is the founder of Oryx Institute, a venture-first Namibian practice for research, practical work and operating ventures.",
    },
    eyebrow: "Founder",
    title: "Tangi",
    lede: "Founder of Oryx Institute.",
    introTitle: "A practical starting point",
    intro: "Tangi founded Oryx Institute as a venture-first practice: research, practical work and operating ventures that learn in real conditions. The work is grounded in Namibia, with the long-term intention of building a new polytechnic only through the right public process.",
    statusTitle: "What Oryx is now",
    status: "Oryx currently conducts research and practice work and operates ventures. It is not presently registered as a training provider with the Namibia Training Authority, and it does not offer accredited programmes, qualifications, applications or enrolment. Future learning activity and registration are planned separately, not promised.",
    linkedin: "Connect on LinkedIn",
    verseLabel: "A word for the work",
    verse: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men.",
    reference: "Colossians 3:23, King James Version (public domain)",
    work: "See Oryx’s work",
    statusLink: "Read institutional status",
  },
  af: {
    meta: {
      title: "Tangi | Stigter",
      description: "Tangi is die stigter van Oryx Instituut, ’n onderneming-eerste Namibiese praktyk vir navorsing, praktiese werk en bedryfs-ondernemings.",
    },
    eyebrow: "Stigter",
    title: "Tangi",
    lede: "Stigter van Oryx Instituut.",
    introTitle: "’n Praktiese beginpunt",
    intro: "Tangi het Oryx Instituut as ’n onderneming-eerste praktyk gestig: navorsing, praktiese werk en bedryfs-ondernemings wat in werklike omstandighede leer. Die werk is in Namibië gegrond, met die langtermynvoorneme om slegs deur die regte openbare proses ’n nuwe politegniese instituut te bou.",
    statusTitle: "Wat Oryx nou is",
    status: "Oryx doen tans navorsing en praktykwerk en bedryf ondernemings. Dit is nie tans as ’n opleidingsverskaffer by die Namibia Training Authority geregistreer nie en bied nie geakkrediteerde programme, kwalifikasies, aansoeke of inskrywing aan nie. Toekomstige leeraktiwiteit en registrasie word afsonderlik beplan, nie belowe nie.",
    linkedin: "Skakel op LinkedIn",
    verseLabel: "’n Woord vir die werk",
    verse: "En wat julle ook al doen, doen dit van harte soos vir die Here en nie vir mense nie.",
    reference: "Kolossense 3:23, 1933/1953 Afrikaanse Vertaling (public domain)",
    work: "Sien Oryx se werk",
    statusLink: "Lees institusionele status",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const t = copy[lang];
  return pageMetadata({
    lang,
    path: "/Tangi",
    title: t.meta.title,
    description: t.meta.description,
    socialTitle: `${t.meta.title} | Oryx Institute`,
    socialDescription: t.meta.description,
    image: { url: "/images/founder/tangi-founder.jpeg", width: 607, height: 1280, alt: "Tangi, founder of Oryx Institute" },
  });
}

export default async function TangiPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: t.meta.title,
    description: t.meta.description,
    url: `${site.url}${A("/Tangi")}`,
    isPartOf: { "@id": schemaIds.website },
    mainEntity: {
      "@type": "Person",
      name: "Tangi",
      jobTitle: lang === "af" ? "Stigter" : "Founder",
      worksFor: { "@id": schemaIds.org },
      sameAs: ["https://linkedin.com/in/tangi47"],
      image: `${site.url}/images/founder/tangi-founder.jpeg`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead eyebrow={t.eyebrow} title={t.title}>
        <p>{t.lede}</p>
      </PageHead>
      <div className="section pt-0" data-sc-act="flow">
        <div className="shell">
          <section className="hair-t grid gap-10 py-12 lg:grid-cols-[minmax(14rem,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16" data-sc-in>
            <figure className="max-w-[28rem] overflow-hidden bg-[var(--mist)]">
              <Image
                src="/images/founder/tangi-founder.jpeg"
                alt="Tangi, founder of Oryx Institute"
                width={607}
                height={1280}
                priority
                sizes="(min-width: 64rem) 28rem, 100vw"
                className="h-auto w-full object-cover"
              />
            </figure>
            <div className="lg:pt-4">
              <p className="eyebrow eyebrow--ink">{t.introTitle}</p>
              <p className="lede mt-5">{t.intro}</p>
              <a href="https://linkedin.com/in/tangi47" target="_blank" rel="noopener noreferrer" className="btn--quiet mt-8 inline-flex">
                {t.linkedin} <span className="arr" aria-hidden="true">↗</span>
              </a>
            </div>
          </section>

          <section className="hair-t grid gap-8 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16" data-sc-in>
            <p className="eyebrow eyebrow--ink">{t.statusTitle}</p>
            <p className="lede">{t.status}</p>
          </section>

          <aside className="border-y border-[var(--ink)] py-10 text-center" data-sc-in>
            <p className="eyebrow eyebrow--ink">{t.verseLabel}</p>
            <blockquote className="mx-auto mt-5 max-w-[26ch] font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,4.15rem)] leading-[0.98] tracking-[-0.045em]">“{t.verse}”</blockquote>
            <p className="mt-5 text-sm tracking-[0.08em] text-[var(--ink-muted)]">{t.reference}</p>
          </aside>

          <nav className="flex flex-wrap gap-x-7 gap-y-4 py-9" aria-label="Founder page navigation">
            <Link href={A("/about")} className="link-type">{t.work} <span aria-hidden="true">→</span></Link>
            <Link href={A("/status")} className="link-type">{t.statusLink} <span aria-hidden="true">→</span></Link>
          </nav>
        </div>
      </div>
    </>
  );
}
