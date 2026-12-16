"use client";

import { useRef } from "react";
import { useRouter } from "../context/RouterContext";
import { useEditorialScroll } from "../hooks/useEditorialScroll";
import { buildBreadcrumbSchema } from "../lib/schema";
import { INSTITUTIONS } from "../data/site";
import { ROUTE_META } from "../lib/titles";
import { CookieBanner } from "./CookieBanner";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { ScrollTopButton } from "./ScrollTopButton";
import { SectionIndexNav } from "./SectionIndexNav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const { fullPath, basePath, locale } = useRouter();
  const mainRef = useRef<HTMLElement>(null);

  useEditorialScroll(mainRef, fullPath);

  const institutionMatch = basePath.startsWith("/institutions/")
    ? INSTITUTIONS[locale].find(
        (item) => item.slug === basePath.slice("/institutions/".length)
      )
    : undefined;

  const pageTitle =
    institutionMatch?.code ??
    (basePath === "/blog/corner-spa"
      ? "Corner Spa"
      : ROUTE_META[basePath]?.title[locale] ??
        (locale === "af" ? "Oryx Instituut" : "Oryx Institute"));

  return (
    <div className="min-h-[100dvh] flex flex-col">
      {basePath !== "/" && (
        <JsonLd data={buildBreadcrumbSchema(basePath, pageTitle, locale)} />
      )}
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
        <Footer />
      </div>
      <SectionIndexNav />
      <ScrollTopButton />
      <CookieBanner />
    </div>
  );
}
