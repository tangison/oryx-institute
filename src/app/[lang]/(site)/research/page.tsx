import type { Metadata } from "next";
import Link from "next/link";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: {
      title: "Oryx Institute Research",
      description: "Oryx Institute researches how Namibian businesses work and uses it in teaching.",
    },
    eyebrow: "Research",
    h1: "Research for real Namibian business.",
    lede: "Research is what Oryx Institute teaches from.",
    researchTitle: "What we research.",
    researchBody:
      "How a small business prices, hires, cooperates and survives. The work stays close to the decisions a business has to make.",
    lessonTitle: "How it enters the lesson.",
    lessonBody:
      "National courses will give the theory when courses open. Business acumen gives learners a way to use it for themselves. Research makes both answer the conditions of real work.",
    practiceTitle: "Then it goes into practice.",
    practiceBody: "Practice camps put the research and course work inside a real problem.",
    ventures: "See Ventures",
    practice: "See Practice",
    enquire: "Enquire",
  },
  af: {
    meta: {
      title: "Navorsing in Namibië | Oryx Institute",
      description: "Oryx Institute ondersoek hoe Namibiese besighede werk en gebruik dit in onderrig.",
    },
    eyebrow: "Navorsing",
    h1: "Navorsing vir werklike Namibiese besigheid.",
    lede: "Navorsing is waaruit Oryx Institute leer.",
    researchTitle: "Wat ons ondersoek.",
    researchBody:
      "Hoe ’n klein besigheid prys, aanstel, saamwerk en oorleef. Die werk bly naby aan die besluite wat ’n besigheid moet neem.",
    lessonTitle: "Hoe dit in die les kom.",
    lessonBody:
      "Nasionale kursusse sal die teorie gee wanneer kursusse oop is. Besigheidsvernuf wys leerders hoe om dit vir hulself te gebruik. Navorsing laat albei op werklike werksomstandighede antwoord.",
    practiceTitle: "Dan gaan dit in die praktyk in.",
    practiceBody: "Praktykkampe plaas die navorsing en kursuswerk binne ’n werklike probleem.",
    ventures: "Sien ondernemings",
    practice: "Sien praktyk",
    enquire: "Doen navraag",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/research",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/research.png", width: 1200, height: 630, alt: "Oryx Institute research" },
  });
}

export default async function ResearchPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);

  return (
    <>
      <section className="section-lg screen-intro" data-sc-act="flow">
        <div className="shell">
          <p className="eyebrow eyebrow--ink">{t.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-[17ch]">{t.h1}</h1>
          <p className="lede measure mt-6 text-soft">{t.lede}</p>
        </div>
      </section>

      <section className="section" data-sc-act="flow">
        <div className="shell grid gap-12 md:grid-cols-3" data-sc-in data-sc-stagger="70">
          <article className="border-t border-rule pt-7">
            <h2 className="h-section">{t.researchTitle}</h2>
            <p className="measure mt-5 text-soft">{t.researchBody}</p>
          </article>
          <article className="border-t border-rule pt-7">
            <h2 className="h-section">{t.lessonTitle}</h2>
            <p className="measure mt-5 text-soft">{t.lessonBody}</p>
          </article>
          <article className="border-t border-rule pt-7">
            <h2 className="h-section">{t.practiceTitle}</h2>
            <p className="measure mt-5 text-soft">{t.practiceBody}</p>
          </article>
        </div>
        <div className="shell mt-14 flex flex-wrap gap-5">
          <Link href={A("/ventures")} className="btn--quiet">{t.ventures} <span className="arr" aria-hidden="true">→</span></Link>
          <Link href={A("/practice")} className="btn--quiet">{t.practice} <span className="arr" aria-hidden="true">→</span></Link>
          <Link href={A("/enquire")} className="btn">{t.enquire}</Link>
        </div>
      </section>
    </>
  );
}
