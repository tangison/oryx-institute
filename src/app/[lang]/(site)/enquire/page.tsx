import type { Metadata } from "next";
import { ApplyBody } from "@/components/site/apply-body";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    title: "Enquire | Oryx Institute",
    description: "Send one enquiry to Oryx Institute about Ventures, Research or Practice.",
  },
  af: {
    title: "Doen navraag in Namibië | Oryx Institute",
    description: "Stuur een navraag aan Oryx Institute oor ondernemings, navorsing of praktyk.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang];
  return pageMetadata({
    lang,
    path: "/enquire",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/contact.png", width: 1200, height: 630, alt: "Enquire with Oryx Institute" },
  });
}

export default async function EnquirePage({ params }: { params: Promise<{ lang: string }> }) {
  return <ApplyBody lang={langFromParams(await params)} />;
}
