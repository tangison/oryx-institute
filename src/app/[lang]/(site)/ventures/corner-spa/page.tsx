import type { Metadata } from "next";
import Link from "next/link";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: {
      title: "Corner Spa | Oryx Institute Venture",
      description: "Corner Spa is an operating Oryx Institute venture in Windhoek with Mendozer Investments.",
    },
    eyebrow: "Ventures · Operating now",
    h1: "Corner Spa.",
    lede: "An operating venture in Windhoek with Mendozer Investments.",
    body: [
      "This is a real business with real customers, real prices and real problems.",
      "The menu has four massages, two nail treatments and six waxing services.",
      "Bookings are on WhatsApp. Prices are live at spa.mendozer.com.",
    ],
    open: "Open Corner Spa",
    ventures: "Back to Ventures",
  },
  af: {
    meta: {
      title: "Corner Spa in Windhoek | Oryx Institute",
      description: "Corner Spa is ’n bedrywige Oryx Institute-onderneming in Windhoek met Mendozer Investments.",
    },
    eyebrow: "Ondernemings · Werk nou",
    h1: "Corner Spa in Windhoek.",
    lede: "’n Bedrywige onderneming met Mendozer Investments.",
    body: [
      "Dit is ’n werklike besigheid met werklike kliënte, werklike pryse en werklike probleme.",
      "Die spyskaart het vier masserings, twee naelbehandelings en ses wasbehandelings.",
      "Besprekings is op WhatsApp. Pryse is by spa.mendozer.com.",
    ],
    open: "Maak Corner Spa oop",
    ventures: "Terug na ondernemings",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/ventures/corner-spa",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/corner-spa.png", width: 1200, height: 630, alt: "Corner Spa" },
  });
}

export default async function CornerSpaPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);

  return (
    <section className="section-lg screen-intro" data-sc-act="flow">
      <div className="shell">
        <p className="eyebrow eyebrow--ink">{t.eyebrow}</p>
        <h1 className="h-display mt-5">{t.h1}</h1>
        <p className="lede measure mt-6 text-soft">{t.lede}</p>
        <div className="mt-12 max-w-[56ch] border-y border-rule py-7">
          {t.body.map((line) => <p key={line} className="mt-4 first:mt-0">{line}</p>)}
        </div>
        <div className="mt-10 flex flex-wrap gap-5">
          <a href="https://spa.mendozer.com" target="_blank" rel="noopener noreferrer" className="btn">
            {t.open} <span className="arr" aria-hidden="true">→</span>
          </a>
          <Link href={A("/ventures")} className="btn--quiet">
            {t.ventures} <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
