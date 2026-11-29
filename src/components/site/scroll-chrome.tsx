"use client";

import { useEffect, useRef, useState } from "react";
import { chrome, type Lang } from "@/lib/i18n";

/**
 * The scroll widget, driven by one listener.
 *
 * Reading progress lives beside the back-to-top control rather than
 * beneath the header. The control appears only once the visitor is a
 * viewport and a half down, and leaves again near the top. This keeps
 * the masthead clear while keeping the page-position cue close to the
 * action it supports.
 *
 * With JavaScript off the control is hidden. Reduced motion removes
 * only travel smoothing; the control remains available.
 */

const SHOW_AFTER = 640; /* px of scroll before the button steps out */

export function ScrollChrome({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  useEffect(() => {
    const progress = bar.current;
    let mounted = true;

    const paint = () => {
      raf.current = 0;
      if (!mounted) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      if (progress) {
        const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progress.style.transform = `scaleY(${p})`;
      }
      setShow(y > SHOW_AFTER);
    };

    const onScroll = () => {
      if (!raf.current) raf.current = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      mounted = false;
      if (raf.current) window.cancelAnimationFrame(raf.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  };

  const label = chrome[lang].toTop;

  return (
    <button
        type="button"
        className={show ? "scroll-top is-shown" : "scroll-top"}
        onClick={toTop}
        tabIndex={show ? 0 : -1}
        aria-hidden={show ? undefined : true}
        aria-label={label}
        title={label}
      >
        <span className="scroll-top__progress" aria-hidden="true">
          <span className="scroll-top__progress-fill" ref={bar} />
        </span>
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
  );
}
