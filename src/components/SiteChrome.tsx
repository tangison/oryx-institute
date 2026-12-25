"use client";

import { useRef } from "react";
import { useRouter } from "../context/RouterContext";
import { useEditorialScroll } from "../hooks/useEditorialScroll";
import { INSTITUTIONS } from "../data/site";
import { buildPageSchema } from "../lib/schema";
import { ROUTE_META } from "../lib/titles";
import { CookieBanner } from "./CookieBanner";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { PageTransition } from "./PageTransition";
import { ScrollTopButton } from "./ScrollTopButton";
import { SectionIndexNav } from "./SectionIndexNav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const { fullPath, basePath, locale } = useRouter();
  const mainRef = useRef<HTMLElement>(null);
  const isComingSoonRoute = basePath === "/portal";

  useEditorialScroll(mainRef, fullPath);

  const institutionMatch = basePath.startsWith("/institutions/")
    ? INSTITUTIONS[locale].find(
        (item) => item.slug === basePath.slice("/institutions/".length)
      )
    : undefined;

  const pageTitle =
    institutionMatch?.name ??
    (basePath === "/blog/corner-spa"
      ? "Corner Spa"
      : ROUTE_META[basePath]?.title[locale] ??
        (locale === "af" ? "Oryx Instituut" : "Oryx Institute"));

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <JsonLd data={buildPageSchema(basePath, pageTitle, locale)} />
      <Header />
      <div className="page-push-shell">
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="flex-1 page-curtain-main"
        >
          {children}
        </main>
        {!isComingSoonRoute && <Footer />}
      </div>
      {!isComingSoonRoute && <SectionIndexNav />}
      {!isComingSoonRoute && <ScrollTopButton />}
      <CookieBanner />
      <PageTransition />
    </div>
  );
}
