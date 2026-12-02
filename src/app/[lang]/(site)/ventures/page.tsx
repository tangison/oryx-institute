import type { Metadata } from "next";
import Link from "next/link";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: {
      title: "Oryx Institute Ventures",
      description: "See the real businesses Oryx Institute uses as classrooms in Namibia.",
    },
    eyebrow: "Ventures",
    h1: "Ventures at Oryx Institute.",
    lede: "Ventures are where you learn. Oryx Institute runs real businesses as classrooms.",
    spaTitle: "Corner Spa",
    spaStatus: "Operating now · Windhoek · with Mendozer Investments",
    spaBody:
      "Corner Spa is a real customer business. Its short menu has four massages, two nail treatments and six waxing services. Bookings are on WhatsApp. Prices are live at spa.mendozer.com.",
    spaCta: "Open Corner Spa",
    schoolTitle: "Tourism-first school",
    schoolStatus: "Not open · No enrolment yet · Under construction · Oshana",
    schoolBody: "Future areas only: hospitality, tour guiding, safety and administration.",
    enquire: "Enquire",
  },
  af: {
    meta: {
      title: "Ondernemings in Namibië | Oryx Institute",
      description: "Sien die werklike besighede wat Oryx Institute as klaskamers in Namibië gebruik.",
    },
    eyebrow: "Ondernemings",
    h1: "Ondernemings by Oryx Institute.",
    lede: "Ondernemings is waar jy leer. Oryx Institute bedryf werklike besighede as klaskamers.",
    spaTitle: "Corner Spa",
    spaStatus: "Werk nou · Windhoek · met Mendozer Investments",
    spaBody:
      "Corner Spa is ’n werklike kliëntebesigheid. Die kort spyskaart het vier masserings, twee naelbehandelings en ses wasbehandelings. Besprekings is op WhatsApp. Pryse is by spa.mendozer.com.",
    spaCta: "Maak Corner Spa oop",
    schoolTitle: "Toerismegerigte skool",
    schoolStatus: "Nie oop nie · Nog geen inskrywing nie · In aanbou · Oshana",
    schoolBody: "Slegs toekomstige areas: gasvryheid, toerleiding, veiligheid en administrasie.",
    enquire: "Doen navraag",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/ventures",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/ventures.png", width: 1200, height: 630, alt: "Oryx Institute ventures" },
  });
}

export default async function VenturesPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);

  return (
    <>
      <section className="section-lg screen-intro" data-sc-act="flow">
        <div className="shell">
          <p className="eyebrow eyebrow--ink">{t.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-[16ch]">{t.h1}</h1>
          <p className="lede measure mt-6 text-soft">{t.lede}</p>
        </div>
      </section>

      <section className="section" data-sc-act="flow">
        <div className="shell grid gap-10 md:grid-cols-2">
          <article className="border-t border-rule pt-8" data-sc-in>
            <p className="meta">{t.spaStatus}</p>
            <h2 className="h-section mt-4">{t.spaTitle}</h2>
            <p className="measure mt-6 text-soft">{t.spaBody}</p>
            <a href="https://spa.mendozer.com" target="_blank" rel="noopener noreferrer" className="btn mt-8">
              {t.spaCta} <span className="arr" aria-hidden="true">→</span>
            </a>
          </article>

          <article className="border-t border-rule pt-8" data-sc-in>
            <p className="meta">{t.schoolStatus}</p>
            <h2 className="h-section mt-4">{t.schoolTitle}</h2>
            <p className="measure mt-6 text-soft">{t.schoolBody}</p>
            <Link href={A("/enquire")} className="btn--quiet mt-8">
              {t.enquire} <span className="arr" aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
