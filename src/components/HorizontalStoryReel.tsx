"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { STORY_MEDIA } from "../lib/media";
import { SafeImage } from "./SafeImage";

interface StoryChapter {
  index: string;
  title: string;
  story: string;
  cta: string;
  href: string;
  image: string;
  alt: string;
}

export function HorizontalStoryReel() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const chapters: StoryChapter[] = af
    ? [
        {
          index: "01",
          title: "Oriks in die Namib",
          story: "Die embleem kom uit werklike terreinstudie — 'n rustige, waaksame teenwoordigheid op Namibiese gruisvlaktes.",
          cta: "Lees oor die oriks",
          href: `${prefix}/about#about-disclosures`,
          image: STORY_MEDIA.namibiaArtifactsVertical,
          alt: "Argiefcollage van 'n Owambo-kleipot, Erongo-kwarts, landmeter-teodoliet en Namib-duinkontoere",
        },
        {
          index: "02",
          title: "Binnehof in Windhoek",
          story: "Stil vergaderplek waar eienaars, studente en vennote werklike kostes en planne voorlê.",
          cta: "Verken praktyk",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.oryxCourtyard,
          alt: "Sonverligte pleisterbinnehof en skaduwee-kolonnade in Windhoek",
        },
        {
          index: "03",
          title: "Stil diensvloer",
          story: "Corner Spa hou sy omgewing eenvoudig: sandsteenkom, gevoude katoenhanddoeke, duidelike pryse en menslike sorg.",
          cta: "Lees oor Corner Spa",
          href: `${prefix}/blog/corner-spa`,
          image: STORY_MEDIA.spaMinimalLinenStone,
          alt: "Ultra-minimalistiese spa-interieur met een kalksteenkom, gevoude roomkleurige handdoeke en een amberbottel",
        },
        {
          index: "04",
          title: "Eienaars aan tafel",
          story: "Een-tot-een besigheidsadvies bring stigters saam rondom eenheidspryse, personeelbeplanning en skriftelike rekords.",
          cta: "Sien Die Eienaar se Lessenaars",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.counselRoundtableStudy,
          alt: "Twee Namibiese sake-eienaars wat finansiële planne oor 'n houttafel nagaan met terracotta- en bloudruk-argiefpapier",
        },
        {
          index: "05",
          title: "Materiaal en bronne",
          story: "Basalt, geelkoper en aangehaalde primêre data bly in een openbare register wat enige tyd nagegaan kan word.",
          cta: "Open die register",
          href: `${prefix}/register`,
          image: STORY_MEDIA.oryxResearchMineral,
          alt: "Mineraal- en geelkoperstudie op travertynklip in warm ateljeelig",
        },
        {
          index: "06",
          title: "Skedelkus tot Windhoek",
          story: "Van kusopnames tot digitale platforms saam met Tangison Technologies werk elke afdeling aan blywende gehalte.",
          cta: "Sien handelsmerkregister",
          href: `${prefix}/brand`,
          image: STORY_MEDIA.skeletonCoastShipwreck,
          alt: "Skedelkus-skip en argitektoniese fasade op warm roompapier met terracotta-sirkels",
        },
      ]
    : [
        {
          index: "01",
          title: "Artifacts & Field Survey",
          story: "Primary Namibian studies connect physical craft, regional geology and verified labour evidence before teaching begins.",
          cta: "Explore Research",
          href: `${prefix}/research`,
          image: STORY_MEDIA.namibiaArtifactsVertical,
          alt: "Vertical Namibian archive plate pairing an Owambo clay vessel, Erongo quartz, brass theodolite and dune contours",
        },
        {
          index: "02",
          title: "Windhoek Courtyard",
          story: "Quiet sandstone colonnade and desk sessions where owners trade vague pitch decks for written next steps.",
          cta: "View Practice",
          href: `${prefix}/practice`,
          image: STORY_MEDIA.oryxCourtyard,
          alt: "Warm sunlit plaster and sandstone courtyard beside shaded institutional windows",
        },
        {
          index: "03",
          title: "Calm Service Floor",
          story: "Corner Spa keeps only what belongs in the room: carved limestone, folded cream linen and calm attention.",
          cta: "Read Corner Spa Breakdown",
          href: `${prefix}/blog/corner-spa`,
          image: STORY_MEDIA.spaMinimalLinenStone,
          alt: "Ultra-minimalist Windhoek wellness space with limestone basin, folded cream cotton towels and amber glass bottle",
        },
        {
          index: "04",
          title: "Founders at the Table",
          story: "Real pricing and hiring maths worked through side by side across Windhoek founder desks.",
          cta: "Scope Owner's Desk",
          href: `${prefix}/apply?interest=owners-desk`,
          image: STORY_MEDIA.counselRoundtableStudy,
          alt: "Two Namibian business founders discussing financial notes over timber desk beside torn terracotta paper",
        },
        {
          index: "05",
          title: "Tactile Evidence",
          story: "Stone, brass and dated primary sources anchor every figure published across our register.",
          cta: "Inspect the Register",
          href: `${prefix}/register`,
          image: STORY_MEDIA.oryxResearchMineral,
          alt: "Basalt stone and brass specimen resting on a sunlit travertine block",
        },
        {
          index: "06",
          title: "Coast to Polytechnic",
          story: "Maritime heritage and disciplined digital systems come together across Windhoek ventures and print craft.",
          cta: "See Brand Register",
          href: `${prefix}/brand`,
          image: STORY_MEDIA.skeletonCoastShipwreck,
          alt: "Skeleton Coast shipwreck monograph paired with architectural elevation on grid paper and terracotta disc",
        },
      ];

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      const track = trackRef.current;
      const fill = fillRef.current;
      if (!section || !stage || !track) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 64rem)", () => {
        const getDistance = () => Math.max(0, track.scrollWidth - stage.clientWidth);

        const masterTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${Math.max(getDistance(), 480)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              triggerRef.current = self;
              if (fill) {
                fill.style.transform = `scaleX(${Math.max(0.06, self.progress).toFixed(4)})`;
              }
              const idx = Math.min(
                chapters.length - 1,
                Math.max(0, Math.round(self.progress * (chapters.length - 1)))
              );
              setActiveIndex(idx);
            },
          },
        });

        triggerRef.current = masterTween.scrollTrigger ?? null;

        const imgs = Array.from(
          track.querySelectorAll<HTMLElement>(".hscroll-media img")
        );
        imgs.forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -5, scale: 1.08 },
            {
              xPercent: 5,
              scale: 1.02,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".hscroll-card") ?? img,
                containerAnimation: masterTween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });

        const bodies = Array.from(
          track.querySelectorAll<HTMLElement>(".hscroll-card-body")
        );
        bodies.forEach((body, idx) => {
          if (idx === 0) return;
          gsap.fromTo(
            body,
            { y: 18, opacity: 0.55 },
            {
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: body,
                containerAnimation: masterTween,
                start: "left 88%",
                end: "left 52%",
                scrub: 0.4,
              },
            }
          );
        });

        return () => {
          triggerRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true }
  );

  // Sync active chapter dot when scrolling natively on mobile/tablet, and reset desktop reduced-motion transform across breakpoints
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage) return;

    const onScroll = () => {
      if (window.innerWidth >= 1024) return;
      const maxScroll = Math.max(1, stage.scrollWidth - stage.clientWidth);
      const ratio = stage.scrollLeft / maxScroll;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${Math.max(0.08, ratio).toFixed(4)})`;
      }
      setActiveIndex(
        Math.min(
          chapters.length - 1,
          Math.max(0, Math.round(ratio * (chapters.length - 1)))
        )
      );
    };

    const onResize = () => {
      if (window.innerWidth < 1024 && track) {
        track.style.transform = "";
      }
    };

    stage.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      stage.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [chapters.length]);

  const jumpToChapter = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(chapters.length - 1, targetIdx));
      const st = triggerRef.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (window.innerWidth >= 1024) {
        if (st) {
          const ratio = chapters.length > 1 ? clamped / (chapters.length - 1) : 0;
          const y = st.start + ratio * (st.end - st.start);
          window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
          return;
        }

        const stage = stageRef.current;
        const track = trackRef.current;
        if (stage && track) {
          const maxOffset = Math.max(0, track.scrollWidth - stage.clientWidth);
          const ratio = chapters.length > 1 ? clamped / (chapters.length - 1) : 0;
          track.style.transform = `translate3d(${-(ratio * maxOffset)}px, 0, 0)`;
          if (fillRef.current) {
            fillRef.current.style.transform = `scaleX(${Math.max(0.08, ratio).toFixed(4)})`;
          }
          setActiveIndex(clamped);
        }
        return;
      }

      const stage = stageRef.current;
      if (!stage) return;
      const card = stage.querySelectorAll<HTMLElement>(".hscroll-card")[clamped];
      card?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
        inline: "start",
      });
    },
    [chapters.length]
  );

  return (
    <section
      ref={sectionRef}
      id="work-in-motion"
      data-chapter={af ? "Visuele verhale" : "Field dispatches"}
      className="hscroll-section"
      aria-label={af ? "Horisontale storiegalery" : "Horizontal story reel"}
    >
      <div className="shell hscroll-header">
        <div className="grid gap-3 max-w-2xl">
          <p className="hscroll-kicker">
            <span className="tnum">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(chapters.length).padStart(2, "0")}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {af
                ? "Verhale oor Namibiese werk en studiovlyt"
                : "Dispatches across Namibian ground and craft"}
            </span>
          </p>
          <h2 className="h-section text-[var(--on-dark)]">
            {af
              ? "Waar navorsing en mense ontmoet."
              : "Where craft, fieldwork and ventures meet."}
          </h2>
        </div>

        <div className="hscroll-controls">
          <button
            type="button"
            onClick={() => jumpToChapter(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label={af ? "Vorige hoofstuk" : "Previous story plate"}
            className="hscroll-nav-btn"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => jumpToChapter(activeIndex + 1)}
            disabled={activeIndex === chapters.length - 1}
            aria-label={af ? "Volgende hoofstuk" : "Next story plate"}
            className="hscroll-nav-btn"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="shell pt-4 pb-6">
        <div className="hscroll-progress-track" aria-hidden="true">
          <div ref={fillRef} className="hscroll-progress-fill" />
        </div>
      </div>

      <div ref={stageRef} className="hscroll-stage">
        <div ref={trackRef} className="hscroll-track">
          {chapters.map((chapter) => (
            <article key={chapter.index} className="hscroll-card">
              <div className="hscroll-media">
                <SafeImage
                  src={chapter.image}
                  alt={chapter.alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="img-aperture" aria-hidden="true" />
              </div>
              <div className="hscroll-card-body">
                <span className="hscroll-num tnum">{chapter.index}</span>
                <h3 className="hscroll-title">{chapter.title}</h3>
                <p className="hscroll-copy">{chapter.story}</p>
                <div className="pt-2">
                  <AppLink
                    href={chapter.href}
                    className="btn--quiet btn--quiet--ivory"
                  >
                    <span>{chapter.cta}</span>
                    <span className="arr" aria-hidden="true">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </span>
                  </AppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
