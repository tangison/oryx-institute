import type { Metadata } from "next";
import Link from "next/link";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: {
      title: "Oryx Institute | Venture-First Training",
      description:
        "Oryx Institute teaches through ventures, research and practice camps in Namibia.",
    },
    eyebrow: "Venture-first training",
    h1: "Oryx Institute. Learn in a real business, not just about one.",
    pillars: [
      ["Ventures", "Where you learn. Oryx runs real businesses as classrooms."],
      ["Research", "What we teach from. We study how Namibian businesses price, hire, cooperate and survive."],
      ["Practice", "How you learn. Practice camps put the work in your hands."],
    ],
    spa: [
      "Corner Spa is operating now in Windhoek with Mendozer Investments.",
      "Four massages. Two nail treatments. Six waxing services.",
      "Bookings are on WhatsApp. Prices are live at spa.mendozer.com.",
    ],
    enquire: "Enquire",
    learnerTitle: "For learners who want both.",
    learnerBody:
      "A national qualification. And the business acumen to work for yourself when you finish.",
    ventureLink: "See Ventures",
    researchLink: "See Research",
    practiceLink: "See Practice",
  },
  af: {
    meta: {
      title: "Opleiding deur ondernemings | Oryx Institute",
      description:
        "Oryx Institute leer deur ondernemings, navorsing en praktykkampe in Namibië.",
    },
    eyebrow: "Opleiding deur ondernemings",
    h1: "Oryx Institute. Leer in ’n werklike besigheid, nie net daarvan nie.",
    pillars: [
      ["Ondernemings", "Waar jy leer. Oryx Institute bedryf werklike besighede as klaskamers."],
      ["Navorsing", "Waaruit ons leer. Ons bestudeer hoe Namibiese besighede prys, aanstel, saamwerk en oorleef."],
      ["Praktyk", "Hoe jy leer. Praktykkampe sit die werk in jou hande."],
    ],
    spa: [
      "Corner Spa werk nou in Windhoek saam met Mendozer Investments.",
      "Vier masserings. Twee naelbehandelings. Ses wasbehandelings.",
      "Besprekings is op WhatsApp. Pryse is by spa.mendozer.com.",
    ],
    enquire: "Doen navraag",
    learnerTitle: "Vir leerders wat albei wil hê.",
    learnerBody:
      "’n Nasionale kwalifikasie. En die besigheidsvernuf om vir jouself te werk wanneer jy klaar is.",
    ventureLink: "Sien ondernemings",
    researchLink: "Sien navorsing",
    practiceLink: "Sien praktyk",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: "Oryx Institute" },
  });
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const destinations = ["/ventures", "/research", "/practice"] as const;
  const pillars: readonly (readonly [string, string])[] = t.pillars;

  return (
    <>
      <section className="section-lg screen-intro" data-sc-act="flow">
        <div className="shell">
          <p className="eyebrow eyebrow--ink">{t.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-[18ch]">{t.h1}</h1>

          <div className="mt-12 max-w-[62ch] border-y border-rule" data-sc-in data-sc-stagger="70">
            {pillars.map(([name, line]) => (
              <p key={name} className="border-b border-rule py-5 last:border-b-0">
                <strong className="font-medium text-ink">{name} — </strong>{line}
              </p>
            ))}
          </div>

          <div className="mt-12 max-w-[56ch] border-l-2 border-maroon pl-6" data-sc-in>
            {t.spa.map((line) => <p key={line} className="mt-3 first:mt-0 text-soft">{line}</p>)}
          </div>

          <Link href={A("/enquire")} className="btn mt-10">{t.enquire}</Link>
        </div>
      </section>

      <section className="section" data-sc-act="flow">
        <div className="shell grid gap-10 border-t border-rule pt-14 md:grid-cols-[minmax(0,1.1fr)_minmax(16rem,.9fr)]">
          <div>
            <h2 className="h-section max-w-[18ch]">{t.learnerTitle}</h2>
            <p className="measure mt-6 text-soft">{t.learnerBody}</p>
          </div>
          <div className="grid content-start gap-4">
            {[t.ventureLink, t.researchLink, t.practiceLink].map((label, index) => (
              <Link key={label} href={A(destinations[index])} className="btn--quiet">
                {label} <span className="arr" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
