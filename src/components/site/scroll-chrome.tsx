"use client";

import { useEffect, useRef } from "react";
import { chrome, type Lang } from "@/lib/i18n";

/**
 * The scroll widget, driven by an IntersectionObserver sentinel for
 * visibility and the shared GSAP ScrollTrigger engine for the progress
 * ring. No window scroll listeners and no React state updates on scroll.
 */

export function ScrollChrome({ lang }: { lang: Lang }) {
  const sentinelRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    const btn = btnRef.current;
    if (!sentinel || !btn || typeof IntersectionObserver === "undefined") {
      return;
    }

    const applyVisibility = (show: boolean) => {
      btn.classList.toggle("is-shown", show);
      btn.tabIndex = show ? 0 : -1;
      if (show) {
        btn.removeAttribute("aria-hidden");
      } else {
        btn.setAttribute("aria-hidden", "true");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const pastThreshold = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        applyVisibility(pastThreshold);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const toTop = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  };

  const label = chrome[lang].toTop;

  return (
    <>
      <span
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[640px] w-px"
      />
      <button
        ref={btnRef}
        type="button"
        className="scroll-top"
        onClick={toTop}
        tabIndex={-1}
        aria-hidden="true"
        aria-label={label}
        title={label}
      >
        <span
          className="scroll-top__ring"
          ref={ringRef}
          data-sc-progress-ring
          aria-hidden="true"
        />
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
          <path
            d="M8 13.5V2.5M8 2.5L3.5 7M8 2.5L12.5 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </>
  );
}
