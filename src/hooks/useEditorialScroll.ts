"use client";

import { type RefObject, useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

/**
 * Coordinates compositor-only GSAP & ScrollTrigger choreography across all pages:
 * - Instant non-blocking entrance animations on Hero & PageHead
 * - Scroll-scrubbed word reveals, full-bleed dividers, and subtle image parallax
 * - Glitch-free staggered reveals with IntersectionObserver + scroll-position failsafe
 *   so fast scrolling, anchor jumps, or route changes never leave elements stuck at opacity: 0
 * - Footer Curtain Reveal where the page sheet lifts softly over the sticky dark footer
 */
export function useEditorialScroll(
  containerRef: RefObject<HTMLElement | null>,
  routeKey: string
) {
  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      // Always reset root curtain transforms cleanly on every route render
      gsap.set(root, { clearProps: "transform,borderRadius" });

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();
      let cleanupObserver: (() => void) | undefined;

      mm.add(
        {
          desktop: "(min-width: 64rem)",
          mobile: "(max-width: 63.99rem)",
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.desktop);

          // 0a. Hero arrival entrance (HomePage)
          const hero = root.querySelector<HTMLElement>(".hero");
          const heroMedia = root.querySelector<HTMLElement>(".hero-media");
          const heroContent = root.querySelector<HTMLElement>(".hero-content");
          if (heroContent) {
            const heroKids = Array.from(
              heroContent.querySelectorAll<HTMLElement>(
                ".hero-title, .hero-sub, .hero-carousel-controls, .btn--hero-primary, .btn--quiet"
              )
            );
            if (heroKids.length > 0) {
              gsap.fromTo(
                heroKids,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.62,
                  stagger: 0.065,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                }
              );
            }
          }

          // 0b. Sub-page PageHead entrance (About, Research, Brand, Practice, Ventures, Apply, etc.)
          const pageHeadInner = root.querySelector<HTMLElement>(".page-head__inner");
          if (pageHeadInner) {
            const headKids = Array.from(
              pageHeadInner.children
            ) as HTMLElement[];
            if (headKids.length > 0) {
              gsap.fromTo(
                headKids,
                { y: 14, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.54,
                  stagger: 0.06,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                }
              );
            }
          }

          // 1. Multi-plane hero differential parallax
          if (hero && heroMedia) {
            gsap.fromTo(
              heroMedia,
              { yPercent: 0, scale: 1.07 },
              {
                yPercent: 9,
                scale: 1.02,
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
          if (hero && heroContent) {
            gsap.fromTo(
              heroContent,
              { y: 0 },
              {
                y: -22,
                ease: "none",
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          // 1b. Scrubbing Word Reveal for editorial ledes tagged with [data-scrub-text]
          const scrubTargets = Array.from(
            root.querySelectorAll<HTMLElement>("[data-scrub-text]")
          );
          scrubTargets.forEach((el) => {
            const words = Array.from(el.querySelectorAll<HTMLElement>(".scrub-word"));
            if (words.length === 0) return;

            gsap.fromTo(
              words,
              { opacity: 0.28 },
              {
                opacity: 1,
                stagger: 0.04,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  end: "bottom 56%",
                  scrub: 0.4,
                },
              }
            );
          });

          // 2. Photographic dividers (varied subtle drift per divider)
          const dividers = Array.from(
            root.querySelectorAll<HTMLElement>(".divider:not(.peak)")
          );
          dividers.forEach((divider) => {
            const img = divider.querySelector<HTMLElement>("img");
            if (!img) return;
            const isOryxHorizon = divider.classList.contains("divider--oryx");

            gsap.fromTo(
              img,
              isOryxHorizon
                ? { yPercent: 5, scale: 1.12 }
                : { yPercent: -5, xPercent: -1.2, scale: 1.12 },
              {
                yPercent: isOryxHorizon ? -5 : 5,
                xPercent: isOryxHorizon ? 0 : 1.2,
                scale: 1.12,
                ease: "none",
                scrollTrigger: {
                  trigger: divider,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          });

          // 3. Peak full-bleed plate choreography
          const peaks = Array.from(root.querySelectorAll<HTMLElement>(".peak"));
          peaks.forEach((peak) => {
            const mediaImg = peak.querySelector<HTMLElement>(".peak-media img");
            const scrim = peak.querySelector<HTMLElement>(".peak-scrim");

            if (isDesktop && mediaImg && scrim) {
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: peak,
                  start: "top 10%",
                  end: "+=300",
                  pin: true,
                  pinSpacing: true,
                  scrub: 0.5,
                  anticipatePin: 1,
                },
              });

              tl.fromTo(
                mediaImg,
                { scale: 1.11, yPercent: -2.5 },
                { scale: 1.04, yPercent: 2, ease: "none" },
                0
              ).fromTo(
                scrim,
                { y: 24, opacity: 0.94 },
                { y: 0, opacity: 1, ease: "power2.out" },
                0
              );
            } else {
              if (mediaImg) {
                gsap.fromTo(
                  mediaImg,
                  { yPercent: -4, scale: 1.1 },
                  {
                    yPercent: 4,
                    scale: 1.1,
                    ease: "none",
                    scrollTrigger: {
                      trigger: peak,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.5,
                    },
                  }
                );
              }
              if (scrim) {
                gsap.fromTo(
                  scrim,
                  { y: 14, opacity: 0.85 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    ease: "power2.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                      trigger: scrim,
                      start: "top 95%",
                      once: true,
                    },
                  }
                );
              }
            }
          });

          // 4. Unified Failsafe Editorial Reveals across ALL pages & sub-pages
          const revealSelectors = [
            "[data-reveal]",
            ".engine-row",
            ".offer",
            ".ledger-row",
            ".news-row",
            ".dl-card",
            ".dd-card",
            ".swatch",
            ".specimen",
            ".panel",
            ".panel-interactive",
            ".glass-panel",
            ".faq-item",
            ".section .h-section",
            ".plate",
            ".plate-fig",
            ".kit-plate-frame",
          ];

          const rawTargets = Array.from(
            new Set(
              revealSelectors.flatMap((selector) =>
                Array.from(root.querySelectorAll<HTMLElement>(selector))
              )
            )
          );

          // Prevent double-hiding ancestors and nested descendants simultaneously
          const targetSet = new Set(rawTargets);
          const revealTargets = rawTargets.filter((el) => {
            if (el.closest(".hero")) return false;
            if (el.closest(".page-head__inner")) return false;
            let parent = el.parentElement;
            while (parent && parent !== root) {
              if (targetSet.has(parent)) {
                return false;
              }
              parent = parent.parentElement;
            }
            return true;
          });

          const revealedSet = new WeakSet<HTMLElement>();
          const revealElement = (el: HTMLElement, delayIndex = 0) => {
            if (revealedSet.has(el)) return;
            revealedSet.add(el);
            gsap.to(el, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.5,
              delay: Math.min(delayIndex * 0.055, 0.24),
              ease: "power2.out",
              overwrite: "auto",
              clearProps: "transform,opacity",
            });
          };

          const belowFoldTargets: HTMLElement[] = [];
          const viewThreshold = window.innerHeight * 0.96;

          revealTargets.forEach((el, idx) => {
            const rect = el.getBoundingClientRect();
            const isPlate =
              el.classList.contains("plate") ||
              el.classList.contains("plate-fig");

            if (rect.top <= viewThreshold) {
              // Already visible at initial scroll position: animate smoothly from subtle offset, never leave invisible
              revealedSet.add(el);
              gsap.fromTo(
                el,
                { y: 14, opacity: 0, scale: isPlate ? 0.985 : 1 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.48,
                  delay: Math.min(idx * 0.045, 0.2),
                  ease: "power2.out",
                  overwrite: "auto",
                  clearProps: "transform,opacity",
                }
              );
            } else {
              gsap.set(el, { y: 18, opacity: 0, scale: isPlate ? 0.98 : 1 });
              belowFoldTargets.push(el);
            }
          });

          if (belowFoldTargets.length > 0) {
            ScrollTrigger.batch(belowFoldTargets, {
              interval: 0.06,
              batchMax: 6,
              start: "top 98%",
              once: true,
              onEnter: (batch) => {
                (batch as HTMLElement[]).forEach((el, idx) =>
                  revealElement(el, idx)
                );
              },
              onEnterBack: (batch) => {
                (batch as HTMLElement[]).forEach((el, idx) =>
                  revealElement(el, idx)
                );
              },
            });

            // Failsafe IntersectionObserver + scroll sweep guarantees zero white blanks on fast scroll or anchor jumps
            let io: IntersectionObserver | null = null;
            if (typeof IntersectionObserver !== "undefined") {
              io = new IntersectionObserver(
                (entries) => {
                  let delayIdx = 0;
                  entries.forEach((entry) => {
                    if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                      const target = entry.target as HTMLElement;
                      revealElement(target, delayIdx);
                      delayIdx += 1;
                      io?.unobserve(target);
                    }
                  });
                },
                { rootMargin: "160px 0px 160px 0px", threshold: 0.01 }
              );
              belowFoldTargets.forEach((el) => io?.observe(el));
            }

            const sweepVisible = () => {
              const cutoff = window.innerHeight * 1.08;
              let sweepIdx = 0;
              for (const el of belowFoldTargets) {
                if (revealedSet.has(el)) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top <= cutoff) {
                  revealElement(el, sweepIdx);
                  sweepIdx += 1;
                  io?.unobserve(el);
                }
              }
            };

            window.addEventListener("scroll", sweepVisible, { passive: true });
            const safetyTimer = window.setTimeout(sweepVisible, 420);

            cleanupObserver = () => {
              io?.disconnect();
              window.removeEventListener("scroll", sweepVisible);
              window.clearTimeout(safetyTimer);
            };
          }

          // 5. Subtle photographic parallax settle on editorial plates
          const plates = Array.from(root.querySelectorAll<HTMLElement>(".plate"));
          plates.forEach((plate) => {
            const img = plate.querySelector<HTMLElement>("img");
            if (!img) return;
            gsap.fromTo(
              img,
              { scale: 1.07, yPercent: -2 },
              {
                scale: 1.02,
                yPercent: 2,
                ease: "none",
                scrollTrigger: {
                  trigger: plate,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.45,
                },
              }
            );
          });

          // 6. Footer Curtain Reveal: page lifts gracefully over revealed footer
          const footer = document.querySelector<HTMLElement>(".site-footer");
          const footMain = footer?.querySelector<HTMLElement>(".foot-main");
          const footLegal = footer?.querySelector<HTMLElement>(".foot-legal");
          const isTallEnough =
            document.documentElement.scrollHeight > window.innerHeight * 1.15;

          if (footer && isDesktop && isTallEnough) {
            const revealDistance = () =>
              Math.max(footer.offsetHeight || 420, 300);

            gsap.fromTo(
              root,
              {
                scale: 1,
                y: 0,
                borderBottomLeftRadius: "0px",
                borderBottomRightRadius: "0px",
                transformOrigin: "center bottom",
              },
              {
                scale: 0.976,
                y: -14,
                borderBottomLeftRadius: "18px",
                borderBottomRightRadius: "18px",
                ease: "none",
                scrollTrigger: {
                  trigger: root,
                  start: "bottom bottom",
                  end: () => `+=${revealDistance()}`,
                  scrub: 0.35,
                  invalidateOnRefresh: true,
                },
              }
            );

            if (footMain) {
              gsap.fromTo(
                footMain,
                { y: 36, opacity: 0.65, scale: 0.985 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root,
                    start: "bottom bottom",
                    end: () => `+=${revealDistance()}`,
                    scrub: 0.35,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }

            if (footLegal) {
              gsap.fromTo(
                footLegal,
                { y: 18, opacity: 0.72 },
                {
                  y: 0,
                  opacity: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: root,
                    start: "bottom bottom",
                    end: () => `+=${revealDistance()}`,
                    scrub: 0.35,
                    invalidateOnRefresh: true,
                  },
                }
              );
            }
          } else if (footer && footMain) {
            gsap.fromTo(
              footMain,
              { y: 20, opacity: 0.8 },
              {
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: footer,
                  start: "top 96%",
                  end: "top 45%",
                  scrub: 0.35,
                },
              }
            );
          }

          ScrollTrigger.sort();
        }
      );

      return () => {
        cleanupObserver?.();
        gsap.set(root, { clearProps: "transform,borderRadius" });
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [routeKey], revertOnUpdate: true }
  );

  // Refresh ScrollTrigger positions once fonts & images settle after route change
  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (active) ScrollTrigger.refresh();
    };

    const rafId = window.requestAnimationFrame(() => {
      refresh();
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }

    const root = containerRef.current;
    const imgs = root ? Array.from(root.querySelectorAll("img")) : [];
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", refresh, { once: true });
      }
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      imgs.forEach((img) => img.removeEventListener("load", refresh));
    };
  }, [containerRef, routeKey]);
}
