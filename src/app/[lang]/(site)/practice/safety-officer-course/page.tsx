import type { Metadata } from "next";
import { PageHead } from "@/components/site/page-head";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Safety Officer Course | Oryx Institute",
    description: "Safety Officer Course at Oryx Institute: not open / no enrolment yet.",
    h1: "Safety Officer Course.",
    status: "Not open / No enrolment yet",
  },
  af: {
    title: "Veiligheidsbeamptekursus | Oryx Institute",
    description: "Veiligheidsbeamptekursus by Oryx Institute: nie oop nie / nog geen inskrywing nie.",
    h1: "Veiligheidsbeamptekursus.",
    status: "Nie oop nie / Nog geen inskrywing nie",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const t = copy[lang];
  return pageMetadata({
    lang,
    path: "/practice/safety-officer-course",
    title: t.title,
    description: t.description,
    socialTitle: t.title,
    socialDescription: t.description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: "Oryx Institute" },
  });
}

export default async function SafetyOfficerCoursePage({ params }: { params: Promise<{ lang: string }> }) {
  const t = copy[langFromParams(await params)];

  return (
    <>
      <PageHead title={t.h1} />
      <section className="section" data-sc-act="flow">
        <div className="shell">
          <p className="lede measure text-soft">{t.status}</p>
        </div>
      </section>
    </>
  );
}
