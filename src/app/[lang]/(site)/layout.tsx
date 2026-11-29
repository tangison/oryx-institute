import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SCMotion } from "@/components/site/sc-motion";
import { ScrollChrome } from "@/components/site/scroll-chrome";
import { JsonLd } from "@/components/site/json-ld";
import { LANGS, chrome, langFromParams, type Lang } from "@/lib/i18n";
import { breadcrumbGraph, siteGraph } from "@/lib/structured-data";
import { site } from "@/lib/site";
import { siteAf } from "@/lib/site-af";
import "../../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const lang = langFromParams(await params);
  const af = lang === "af";
  const name = af ? siteAf.tradingName : site.tradingName;
  const description = af ? siteAf.description : site.description;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: af
        ? "Oryx Instituut | 'n Nuwe Politegniese Instituut vir Namibië"
        : "Oryx Institute | A New Polytechnic for Namibia",
      /* Each locale uses one clear title pattern and the English-only
         wordmark remains consistent across both language routes. */
      template: af ? `%s | ${name}` : "%s | Oryx Institute",
    },
    description,
    applicationName: site.tradingName,
    authors: [{ name: site.legalName }],
    keywords: [
      "Oryx Institute",
      "Oryx Polytechnic Institute",
      "polytechnic Namibia",
      "business counselling Namibia",
      "market research Namibia",
      "Namibia market intelligence",
      "feasibility research Namibia",
      "route to market Namibia",
      "venture research Namibia",
      "NTA training provider registration",
      "research notes Namibia",
    ],
    icons: {
      icon: [
        { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      type: "website",
      siteName: name,
      locale: af ? "af_NA" : "en_NA",
      /* og:url names THIS page, not the homepage: it must match the
         canonical the page declares. */
      url: `${site.url}${af ? "/af" : ""}`,
      title: name,
      description,
      images: [
        {
          url: "/brand/og/default.png",
          width: 1200,
          height: 630,
          alt: af ? "Oryx Institute: a new polytechnic for Namibia" : "Oryx Institute: a new polytechnic for Namibia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: ["/brand/og/default.png"],
    },
    alternates: {
      canonical: lang === "af" ? "/af" : "/",
    },
  };
}

export default async function SiteLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = langFromParams(await params);
  if (!LANGS.includes(lang as Lang)) notFound();
  const t = chrome[lang];
  const requestHeaders = await headers();
  const publicPath = requestHeaders.get("x-oryx-path") ?? "/";

  return (
    <>
      <JsonLd data={siteGraph()} />
      <JsonLd data={breadcrumbGraph(lang, publicPath)} />
      <SCMotion />
      <a href="#main" className="skip-link" data-nosnippet>
        {t.skip}
      </a>
      <SiteHeader lang={lang} />
      <main id="main" className="w-full max-w-full overflow-x-clip flex-1">
        {children}
      </main>
      <SiteFooter lang={lang} />
      {/* The reading hairline and the conditional back-to-top: one
          client island for the whole chrome, mounted inside the site
          group so error pages stay bare. */}
      <ScrollChrome lang={lang} />
    </>
  );
}
