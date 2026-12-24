"use client";

import { type RefObject, useEffect } from "react";

/**
 * Single IntersectionObserver scroll-reveal system using the unified
 * cubic-bezier(.22, 1, .36, 1) ease curve.
 * - Fires once per element (translateY(28px) -> 0 + opacity, 0.9s)
 * - No parallax > 10px, no bounce, no continuous scroll scrubbing
 * - Immediately reveals above-the-fold items and respects prefers-reduced-motion
 */
export function useEditorialScroll(
  containerRef: RefObject<HTMLElement | null>,
  routeKey: string
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Immediately show elements already inside or above the viewport on route paint
    const vh = window.innerHeight || 900;
    const pending: HTMLElement[] = [];

    targets.forEach((el) => {
      el.classList.remove("is-visible");
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.98) {
        el.classList.add("is-visible");
      } else {
        pending.push(el);
      }
    });

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("is-visible");
          obs.unobserve(el);
        });
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.05,
      }
    );

    pending.forEach((el) => observer.observe(el));

    // Failsafe timer so rapid scrolling or anchor jumps never leave content hidden
    const onScrollFailsafe = () => {
      const limit = (window.innerHeight || 900) * 1.05;
      pending.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < limit) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener("scroll", onScrollFailsafe, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFailsafe);
    };
  }, [containerRef, routeKey]);
}
