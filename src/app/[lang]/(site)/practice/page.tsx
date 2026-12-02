import type { Metadata } from "next";
import Link from "next/link";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: {
      title: "Oryx Institute Practice Camps",
      description: "Practice camps at Oryx Institute put national course work, research and business acumen into real work.",
    },
    h1: "Practice camps at Oryx Institute.",
    lede: "You do the work. You do not just read about it.",
    desk: "Owner's Desk",
    decision: ["What decision?", "Bring the business decision that needs work."],
    get: ["What do you get?", "A place to work through it with national course work, research and business acumen."],
    how: [
      "Choose the real decision.",
      "Do the work in a practice camp.",
      "Use what you learned in the venture and in your own work.",
    ],
    theoryTitle: "The theory has a job to do.",
    theoryBody:
      "National courses give the theory. Research shows how Namibian businesses work. Practice camps make learners use both.",
    ventures: "See Ventures",
    research: "See Research",
    enquire: "Enquire",
  },
  af: {
    meta: {
      title: "Practice Camps in Namibië | Oryx Institute",
      description: "Practice camps by Oryx Institute sit nasionale kursuswerk, navorsing en besigheidsvernuf in werklike werk.",
    },
    h1: "Practice camps by Oryx Institute.",
    lede: "Jy doen die werk. Jy lees nie net daaroor nie.",
    desk: "Owner's Desk",
    decision: ["Watter besluit?", "Bring die besigheidsbesluit wat werk nodig het."],
    get: ["Wat kry jy?", "’n Plek om dit met nasionale kursuswerk, navorsing en besigheidsvernuf deur te werk."],
    how: [
      "Kies die werklike besluit.",
      "Doen die werk in ’n practice camp.",
      "Gebruik wat jy in die venture en in jou eie werk leer.",
    ],
    theoryTitle: "Die teorie het ’n werk om te doen.",
    theoryBody:
      "Nasionale kursusse gee die teorie. Research wys hoe Namibiese besighede werk. Practice camps laat leerders albei gebruik.",
    ventures: "See Ventures",
    research: "See Research",
    enquire: "Enquire",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/practice",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: "Oryx Institute practice camps" },
  });
}

export default async function PracticePage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);

  return (
    <>
      <section className="section-lg screen-intro" data-sc-act="flow">
        <div className="shell">
          <p className="eyebrow eyebrow--ink">Practice</p>
          <h1 className="h-display mt-5 max-w-[18ch]">{t.h1}</h1>
          <p className="lede measure mt-6 text-soft">{t.lede}</p>
        </div>
      </section>

      <section className="section" data-sc-act="flow">
        <div className="shell">
          <p className="eyebrow eyebrow--ink">{t.desk}</p>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {[t.decision, t.get].map(([title, body]) => (
              <article key={title} className="border-t border-rule pt-7" data-sc-in>
                <h2 className="h-section">{title}</h2>
                <p className="measure mt-5 text-soft">{body}</p>
              </article>
            ))}
          </div>
          <ol className="ledger mt-14" data-sc-in data-sc-stagger="70">
            {t.how.map((step, index) => (
              <li className="ledger-row" key={step}>
                <p className="ledger-date">0{index + 1}</p>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-sc-act="flow">
        <div className="shell border-t border-rule pt-14">
          <h2 className="h-section max-w-[18ch]">{t.theoryTitle}</h2>
          <p className="measure mt-6 text-soft">{t.theoryBody}</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <Link href={A("/ventures")} className="btn--quiet">{t.ventures} <span className="arr" aria-hidden="true">→</span></Link>
            <Link href={A("/research")} className="btn--quiet">{t.research} <span className="arr" aria-hidden="true">→</span></Link>
            <Link href={A("/enquire")} className="btn">{t.enquire}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
