"use client";

import { useRef } from "react";
import { useRouter } from "../context/RouterContext";
import { useEditorialScroll } from "../hooks/useEditorialScroll";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollTopButton } from "./ScrollTopButton";
import { SectionIndexNav } from "./SectionIndexNav";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const { fullPath } = useRouter();
  const mainRef = useRef<HTMLElement>(null);

  useEditorialScroll(mainRef, fullPath);

  return (
    <div className="min-h-[100dvh] flex flex-col">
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
    </div>
  );
}
