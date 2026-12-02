import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/page-head";
import { faqs, site } from "@/lib/site";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: { title: "Oryx Institute FAQ", description: "Answers about Oryx Institute ventures, research, practice and enquiries." },
    h1: "Oryx Institute FAQ.",
    lede: "Short answers about Ventures, Research and Practice.",
    enquire: "Enquire",
  },
  af: {
    meta: { title: "Vrae | Oryx Institute", description: "Antwoorde oor Oryx Institute Ventures, Research, Practice en navrae." },
    h1: "Vrae oor Oryx Institute.",
    lede: "Kort antwoorde oor Ventures, Research en Practice.",
    enquire: "Enquire",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/faq",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/faq.png", width: 1200, height: 630, alt: "Oryx Institute FAQ" },
  });
}

export default async function FaqPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead title={t.h1}><p>{t.lede}</p></PageHead>
      <section className="section" data-sc-act="flow">
        <div className="shell">
          <div className="faq-list" data-sc-in data-sc-stagger="40">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary><span>{faq.q}</span><span className="faq-sign" aria-hidden="true">+</span></summary>
                <p className="faq-a">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-5">
            <Link href={A("/enquire")} className="btn">{t.enquire}</Link>
            <a href={`mailto:${site.email}`} className="btn--quiet">{site.email}</a>
          </div>
        </div>
      </section>
    </>
  );
}
