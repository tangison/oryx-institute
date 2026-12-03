"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * The single scroll layer for the entire application, on GSAP + ScrollTrigger.
 *
 * The page states its motion declaratively and this component wires it:
 *
 *   data-sc-act="flow" | "scrub"   a scroll region; parallax layers inside
 *                                  it are scrubbed across its crossing.
 *   data-sc-act="pin"               a pinned act: the [data-sc-stage]
 *                                  child is pinned by ScrollTrigger for
 *                                  data-sc-span viewports (2.5 = 250vh).
 *   data-sc-parallax="<rate>"       translateY = rate x (progress - .5) x
 *                                  100px across the act. Negative recedes.
 *   data-sc-in                      fade+rise once on entry (CSS class
 *                                  .sc-in; with data-sc-stagger="ms" the
 *                                  children reveal in a stagger instead).
 *   data-sc-reveal                  fade+horizontal settle once on entry
 *                                  (transform + opacity only).
 *   data-sc-folio                   proof-sheet leaf transforms scrubbed
 *                                  directly on the leaf elements.
 *   data-sc-progress-ring           reading progress ring on the back-to-top
 *                                  control.
 */

type Engine = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let enginePromise: Promise<Engine> | null = null;

function loadEngine(): Promise<Engine> {
  if (!enginePromise) {
    enginePromise = (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      gsapMod.gsap.registerPlugin(stMod.ScrollTrigger);
      return { gsap: gsapMod.gsap, ScrollTrigger: stMod.ScrollTrigger };
    })();
  }
  return enginePromise;
}

function reduced(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Everything the CSS pre-hides, shown at once: the no-motion state. */
function revealAll(root: Document) {
  root.querySelectorAll<HTMLElement>("[data-sc-in]").forEach((el) => {
    el.classList.add("sc-in", "sc-instant");
    if (el.hasAttribute("data-sc-stagger")) {
      Array.from(el.children).forEach((c) =>
        c.classList.add("sc-in", "sc-instant")
      );
    }
  });
  root
    .querySelectorAll<HTMLElement>("[data-sc-reveal]")
    .forEach((el) => el.classList.add("sc-revealed", "sc-instant"));
}

function build(root: Document, engine: Engine) {
  const { gsap, ScrollTrigger } = engine;
  const mobile = window.innerWidth < 768;

  return gsap.context(() => {
    /* Reading progress ring in the back-to-top control. */
    const ring = root.querySelector<HTMLElement>("[data-sc-progress-ring]");
    if (ring) {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          ring.style.setProperty(
            "--scroll-progress-angle",
            `${(self.progress * 360).toFixed(1)}deg`
          );
        },
      });
    }

    /* Pins first: later triggers measure against them. */
    root.querySelectorAll<HTMLElement>('[data-sc-act="pin"]').forEach((act) => {
      const stage = act.querySelector<HTMLElement>("[data-sc-stage]");
      if (!stage) return;

      let span = parseFloat(act.getAttribute("data-sc-span") || "2");
      if (!Number.isFinite(span) || span <= 0) span = 2;
      if (mobile) span = Math.max(1, span * 0.45);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: act,
          start: "top top",
          end: () => "+=" + Math.round(span * window.innerHeight),
          pin: stage,
          scrub: true,
          anticipatePin: 1,
        },
      });

      /* Cross-faded rows: one engine at a time, no sliding. */
      const rows = gsap.utils.toArray<HTMLElement>("[data-sc-row]", stage);
      if (rows.length > 1) {
        gsap.set(rows.slice(1), { autoAlpha: 0, y: 14 });
        const seg = 1 / (rows.length - 1);
        rows.slice(1).forEach((row, i) => {
          const at = (i + 1 - 0.62) * seg;
          tl.to(rows[i], { autoAlpha: 0, y: -10, duration: seg * 0.24 }, at).to(
            row,
            { autoAlpha: 1, y: 0, duration: seg * 0.24 },
            at
          );
        });
      }

      /* The copy block over a full-bleed photograph: in over the
         first fifth, then it holds while the pin plays out. */
      stage.querySelectorAll<HTMLElement>("[data-sc-scrim]").forEach((el) => {
        tl.fromTo(
          el,
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" },
          0.02
        );
      });

      /* The photograph settles a hair as the pin runs: depth,
         not decoration. */
      stage.querySelectorAll<HTMLElement>("[data-sc-scale]").forEach((el) => {
        tl.fromTo(el, { scale: 1.06 }, { scale: 1, duration: 0.9, ease: "none" }, 0);
      });
    });

    /* Research folio proof-sheet leaves: transform updated directly on
       each leaf element via ScrollTrigger scrub. */
    if (!mobile) {
      root.querySelectorAll<HTMLElement>("[data-sc-folio]").forEach((folio) => {
        const leftLeaf = folio.querySelector<HTMLElement>('[data-sc-folio-leaf="left"]');
        const rightLeaf = folio.querySelector<HTMLElement>('[data-sc-folio-leaf="right"]');
        if (leftLeaf) {
          gsap.fromTo(
            leftLeaf,
            { xPercent: 0 },
            {
              xPercent: -102,
              ease: "none",
              scrollTrigger: {
                trigger: folio,
                start: "top 78%",
                end: "bottom 45%",
                scrub: true,
              },
            }
          );
        }
        if (rightLeaf) {
          gsap.fromTo(
            rightLeaf,
            { xPercent: 0 },
            {
              xPercent: 102,
              ease: "none",
              scrollTrigger: {
                trigger: folio,
                start: "top 78%",
                end: "bottom 45%",
                scrub: true,
              },
            }
          );
        }
      });
    }

    /* Parallax inside flow and scrub acts, scrubbed across the
       act's full crossing of the viewport. */
    root.querySelectorAll<HTMLElement>("[data-sc-act]").forEach((act) => {
      if (act.getAttribute("data-sc-act") === "pin") return;
      act.querySelectorAll<HTMLElement>("[data-sc-parallax]").forEach((el) => {
        const rate = parseFloat(el.getAttribute("data-sc-parallax") || "0");
        if (!Number.isFinite(rate) || rate === 0) return;
        const travel = rate * 50 * (mobile ? 0.5 : 1);
        gsap.fromTo(
          el,
          { y: -travel },
          {
            y: travel,
            ease: "none",
            scrollTrigger: {
              trigger: act,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    });

    /* In-view reveals. Blocks already inside the viewport land
       still, by design: the landing view never animates in. */
    const vh = window.innerHeight;
    root.querySelectorAll<HTMLElement>("[data-sc-in]").forEach((el) => {
      const kids = el.hasAttribute("data-sc-stagger")
        ? Array.from(el.children)
        : null;
      if (el.getBoundingClientRect().top < vh * 0.9) {
        el.classList.add("sc-in", "sc-instant");
        kids?.forEach((c) => c.classList.add("sc-in", "sc-instant"));
        return;
      }
      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => {
          el.classList.add("sc-in");
          if (kids) {
            const step = parseFloat(el.getAttribute("data-sc-stagger") || "70");
            kids.forEach((c, i) =>
              window.setTimeout(
                () => c.classList.add("sc-in"),
                Number.isFinite(step) ? i * step : i * 70
              )
            );
          }
        },
      });
    });

    /* Edge reveals: transform + opacity only. */
    root.querySelectorAll<HTMLElement>("[data-sc-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.85) {
        el.classList.add("sc-revealed", "sc-instant");
        return;
      }
      ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        once: true,
        onEnter: () => el.classList.add("sc-revealed"),
      });
    });
  }, root);
}

export function SCMotion() {
  const pathname = usePathname();

  useEffect(() => {
    /* Reduced motion: no engine, no pins, no scrub, no hiding.
       Everything reads immediately, exactly as printed. */
    if (reduced()) {
      document.documentElement.classList.remove("sc-ready");
      revealAll(document);
      return;
    }

    let dead = false;
    let ctx: { revert: () => void } | null = null;
    let timer = 0;

    const start = async () => {
      if (dead) return;
      let engine: Engine;
      try {
        engine = await loadEngine();
      } catch {
        return;
      }
      if (dead) return;

      document.documentElement.classList.add("sc-ready");
      const hasPins = document.querySelector('[data-sc-act="pin"]') !== null;
      const savedScroll = hasPins ? window.scrollY : null;
      ctx = build(document, engine);
      engine.ScrollTrigger.refresh();
      if (
        savedScroll !== null &&
        Math.abs(window.scrollY - savedScroll) > 2
      ) {
        window.scrollTo({
          top: savedScroll,
          behavior: "instant" as ScrollBehavior,
        });
      }
    };

    timer = window.setTimeout(start, 60);

    return () => {
      dead = true;
      if (timer) window.clearTimeout(timer);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
