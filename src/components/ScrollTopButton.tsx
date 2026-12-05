"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useRouter } from "../context/RouterContext";
import { ScrollTrigger } from "../lib/gsap";

const SHOW_AFTER_PX = 140;

export function ScrollTopButton() {
  const { fullPath, locale } = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const isVisible = y >= SHOW_AFTER_PX;
      setVisible((prev) => (prev === isVisible ? prev : isVisible));
    };

    sync();

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });

    let ro: ResizeObserver | null = null;
    let rafId = 0;
    let lastScrollHeight = document.documentElement.scrollHeight;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          const nextHeight = document.documentElement.scrollHeight;
          if (nextHeight !== lastScrollHeight) {
            ScrollTrigger.refresh();
            lastScrollHeight = document.documentElement.scrollHeight;
          }
          sync();
        });
      });
      ro.observe(document.body);
    }

    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [fullPath]);

  const handleScrollTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      data-visible={visible ? "true" : "false"}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      disabled={!visible}
      onClick={handleScrollTop}
      aria-label={locale === "af" ? "Rol terug na bo" : "Scroll to top"}
      className="scroll-top-btn"
    >
      <ArrowUp className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span className="hidden sm:inline">{locale === "af" ? "Bo" : "Top"}</span>
    </button>
  );
}
