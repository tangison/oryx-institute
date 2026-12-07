"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import {
  OFFICE_CONTACT,
  PRIMARY_NAV,
  SEARCH_INDEX,
  SECONDARY_NAV,
  SOCIAL_CHANNELS,
} from "../data/site";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { STORY_MEDIA } from "../lib/media";
import { isSameRoute } from "../lib/router";
import { searchEntries } from "../lib/search";
import { SafeImage } from "./SafeImage";

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const selectors =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll<HTMLElement>(selectors)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
}

const emptySubscribe = () => () => {};

export function Header() {
  const { fullPath, locale, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const darkActive = hydrated && theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prevMenuOpen = useRef(false);
  const prevSearchOpen = useRef(false);

  const primaryNav = PRIMARY_NAV[locale];
  const barLinks = primaryNav.slice(0, 5);
  const secondaryNav = SECONDARY_NAV[locale];

  const results = useMemo(
    () => searchEntries(SEARCH_INDEX, query, locale),
    [query, locale]
  );

  // Reading progress hairline synced with scroll
  useGSAP(
    () => {
      const bar = progressBarRef.current;
      if (!bar) return;

      bar.style.transform = "scaleX(0)";
      const mm = gsap.matchMedia();
      mm.add("all", () => {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
          },
        });
      });

      return () => mm.revert();
    },
    { dependencies: [fullPath], revertOnUpdate: true }
  );

  // Close drawers when route changes
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [fullPath]);

  // Synchronized full-website push + scroll lock (prevents background scroll when open)
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    html.classList.toggle("menu-pushed", menuOpen);

    if (menuOpen || searchOpen) {
      body.classList.add("menu-locked");
      html.classList.add("scroll-locked");
    } else {
      body.classList.remove("menu-locked");
      html.classList.remove("scroll-locked");
    }

    return () => {
      html.classList.remove("menu-pushed", "scroll-locked");
      body.classList.remove("menu-locked");
    };
  }, [menuOpen, searchOpen]);

  // Reset highlighted search result when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query, locale]);

  // Reset carousel index when menu closes or language changes
  useEffect(() => {
    if (!menuOpen) {
      setCarouselIndex(0);
    }
  }, [menuOpen, locale]);

  // Keyboard shortcuts for Search, Escape, Carousel arrows, and Focus Trapping
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (searchOpen) {
          e.preventDefault();
          setSearchOpen(false);
          return;
        }
        if (menuOpen) {
          e.preventDefault();
          setMenuOpen(false);
          return;
        }
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen(true);
        return;
      }

      if (e.key === "Tab" && (searchOpen || menuOpen)) {
        const container = searchOpen
          ? searchPanelRef.current
          : menuPanelRef.current;
        const focusables = getFocusableElements(container);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, searchOpen]);

  // Focus management for Search modal
  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 30);
      prevSearchOpen.current = true;
      return () => window.clearTimeout(timer);
    }
    setQuery("");
    if (prevSearchOpen.current) {
      searchTriggerRef.current?.focus();
    }
    prevSearchOpen.current = false;
  }, [searchOpen]);

  // Focus management for Off-Canvas Menu drawer
  useEffect(() => {
    if (menuOpen) {
      const timer = window.setTimeout(() => {
        menuCloseRef.current?.focus();
      }, 60);
      prevMenuOpen.current = true;
      return () => window.clearTimeout(timer);
    }
    if (prevMenuOpen.current) {
      menuTriggerRef.current?.focus();
    }
    prevMenuOpen.current = false;
  }, [menuOpen]);

  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const homeHref = af ? "/af" : "/";
  const applyHref = `${prefix}/apply`;

  const featuredStories = af
    ? [
        {
          title: "Navorsing",
          subtitle: "Veldwerk, notas met bronne en markontwikkeling",
          path: "/af/research",
          image: STORY_MEDIA.namibiaArtifactsVertical,
          alt: "Argiefcollage van 'n Owambo-kleipot, Erongo-kwartskristal, landmeters-teodoliet en Namib-duinkontoere",
        },
        {
          title: "Praktyk",
          subtitle: "Die Eienaar se Lessenaar en skriftelike advies",
          path: "/af/practice",
          image: STORY_MEDIA.servicemanTubesCompass,
          alt: "Vintage tegnikus wat vakuumbuise toets naas 'n klassieke boogtekening en koperkompas",
        },
        {
          title: "Ondernemings",
          subtitle: "Corner Spa in Windhoek met Mendozer Investments",
          path: "/af/ventures",
          image: STORY_MEDIA.crtMonolithMonograph,
          alt: "1970's-rekenaar, ponskaart, rooi duine en uitgekerfde klipmonoliet op geruite argiefpapier",
        },
        {
          title: "Aankondigings",
          subtitle: "Bevestigde kennisgewings, sprekers en praktykopdaterings",
          path: "/af/announcements",
          image: STORY_MEDIA.oryxPlains,
          alt: "Botaniese inktekening van 'n Namibiese oriks op warm ruitjespapier met 'n saliegroen strook en oker son",
        },
        {
          title: "Die Register",
          subtitle: "Openbare rekords, datums en regulatoriese status",
          path: "/af/register",
          image: STORY_MEDIA.namibiaHorizonCollage,
          alt: "Warm Namib-woestynduinhorison op oker kontoerpapier met 'n antieke kompas en oriks in die verte",
        },
      ]
    : [
        {
          title: "Research",
          subtitle: "Field notes, Market R&D and published Namibian sources",
          path: "/research",
          image: STORY_MEDIA.namibiaArtifactsVertical,
          alt: "Namibian archive collage pairing a coiled Owambo vessel, Erongo quartz cluster, brass theodolite and Namib dune contours",
        },
        {
          title: "Practice",
          subtitle: "Owner's Desk business counselling with written records",
          path: "/practice",
          image: STORY_MEDIA.servicemanTubesCompass,
          alt: "Vintage uniformed serviceman testing vacuum-tube electronics beside an architectural arch drawing and brass compass",
        },
        {
          title: "Ventures",
          subtitle: "Corner Spa wellness operations with Mendozer in Windhoek",
          path: "/ventures",
          image: STORY_MEDIA.crtMonolithMonograph,
          alt: "1970s microcomputer, punched card, red dune fragment and carved stone monolith on gridded paper",
        },
        {
          title: "Announcements",
          subtitle: "Institutional notices, public speakers and schedule updates",
          path: "/announcements",
          image: STORY_MEDIA.oryxPlains,
          alt: "Pen-and-ink illustration of a standing Namibian oryx on cream grid ledger paper with sage edge and ochre sun",
        },
        {
          title: "The Register",
          subtitle: "Dated institutional updates and NTA regulatory record",
          path: "/register",
          image: STORY_MEDIA.namibiaHorizonCollage,
          alt: "Simple Namib desert dune horizon layered on ochre contour paper with compass rose and distant oryx silhouette",
        },
      ];

  const activeSlide = featuredStories[carouselIndex] ?? featuredStories[0];
  const prevSlide = () =>
    setCarouselIndex(
      (i) => (i - 1 + featuredStories.length) % featuredStories.length
    );
  const nextSlide = () =>
    setCarouselIndex((i) => (i + 1) % featuredStories.length);

  const featuredPaths = new Set(featuredStories.map((s) => s.path));
  const directoryLinks = [
    ...primaryNav,
    ...secondaryNav,
  ].filter((item) => item.path !== applyHref && !featuredPaths.has(item.path));

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      {/* Boxy / Squarish Floating Glass Navigation Header */}
      <header className="site-header">
        <a href="#main" className="skip-link">
          {af ? "Spring na inhoud" : "Skip to content"}
        </a>

        <div className="header-bar">
          <AppLink
            href={homeHref}
            aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
            className="shrink-0 flex items-center min-h-[2.75rem]"
          >
            <SafeImage
              src="/brand/oryx-lockup.svg"
              alt="Oryx Polytechnic Institute logo"
              className="h-10 sm:h-11 w-auto object-contain dark:hidden"
              loading="eager"
            />
            <SafeImage
              src="/brand/oryx-lockup-ivory.svg"
              alt="Oryx Polytechnic Institute logo"
              className="hidden dark:block h-10 sm:h-11 w-auto object-contain"
              loading="eager"
            />
          </AppLink>

          <nav aria-label="Primary" className="nav-links">
            <ul className="flex items-center gap-1 xl:gap-3">
              {barLinks.map((item) => (
                <li key={item.path}>
                  <AppLink
                    href={item.path}
                    aria-current={
                      isSameRoute(fullPath, item.path) ? "page" : undefined
                    }
                    className="nav-link"
                  >
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-tools">
            <button
              ref={searchTriggerRef}
              type="button"
              className="header-icon-btn"
              aria-expanded={searchOpen}
              aria-controls="site-search-dialog"
              aria-label={af ? "Soek op webwerf" : "Search site"}
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
            </button>

            <AppLink href={applyHref} className="header-cta btn btn--sm">
              {af ? "Doen navraag" : "Enquire"}
            </AppLink>

            <button
              ref={menuTriggerRef}
              type="button"
              className="header-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-menu-dialog"
              aria-label={
                menuOpen
                  ? af
                    ? "Sluit kieslys"
                    : "Close menu"
                  : af
                  ? "Open kieslys"
                  : "Open menu"
              }
              data-open={menuOpen ? "true" : "false"}
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((prev) => !prev);
              }}
            >
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Pushed Backdrop Scrim (shows on left sliver on desktop, click to retract push) */}
      <div
        className="offcanvas-backdrop"
        data-open={menuOpen ? "true" : "false"}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      {/* Full-Height Expansive Push-Canvas Navigation Drawer + Featured Carousel */}
      <div
        ref={menuPanelRef}
        id="site-menu-dialog"
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        aria-label={af ? "Webwerfkieslys" : "Site navigation drawer"}
        className="offcanvas-drawer"
        data-open={menuOpen ? "true" : "false"}
      >
        <div className="offcanvas-head">
          <AppLink
            href={homeHref}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
            aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
            className="flex items-center shrink-0"
          >
            <SafeImage
              src="/brand/oryx-lockup.svg"
              alt="Oryx Polytechnic Institute logo"
              className="h-9 sm:h-10 w-auto object-contain dark:hidden"
              loading="eager"
            />
            <SafeImage
              src="/brand/oryx-lockup-ivory.svg"
              alt="Oryx Polytechnic Institute logo"
              className="hidden dark:block h-9 sm:h-10 w-auto object-contain"
              loading="eager"
            />
          </AppLink>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={toggleTheme}
              aria-pressed={darkActive}
              aria-label={
                darkActive
                  ? af
                    ? "Skakel oor na ligte tema"
                    : "Switch to light theme"
                  : af
                  ? "Skakel oor na donker tema"
                  : "Switch to dark theme"
              }
              className="header-icon-btn"
            >
              <Sun className="hidden dark:block w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
              <Moon className="block dark:hidden w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
            </button>
            <button
              ref={menuCloseRef}
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              aria-label={af ? "Sluit kieslys" : "Close menu"}
              className="header-menu-btn"
              data-open="true"
            >
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        <div className="offcanvas-body">
          {/* Left / Major Stage: Expansive Featured Work Carousel */}
          <div className="offcanvas-carousel-wrap">
            <div className="flex items-center justify-between gap-4">
              <p className="meta">
                {af ? "Uitgeligte werk" : "Featured work"}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={prevSlide}
                  aria-label={af ? "Vorige uitgeligte bladsy" : "Previous featured page"}
                  className="header-icon-btn"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={nextSlide}
                  aria-label={af ? "Volgende uitgeligte bladsy" : "Next featured page"}
                  className="header-icon-btn"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="offcanvas-carousel-stage">
              <SafeImage
                key={activeSlide.image}
                src={activeSlide.image}
                alt={activeSlide.alt}
                className="w-full h-full object-cover transition-transform duration-500"
                loading="eager"
              />
              <div className="img-aperture-glass">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="grid gap-1 max-w-lg">
                    <h2 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                      {activeSlide.title}
                    </h2>
                    <p className="text-sm text-white/85 leading-snug">
                      {activeSlide.subtitle}
                    </p>
                  </div>
                  <AppLink
                    href={activeSlide.path}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    className="btn btn--hero-primary btn--sm shrink-0"
                  >
                    <span>{af ? "Open afdeling" : "Open section"}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </AppLink>
                </div>
              </div>
            </div>

            {/* Carousel Thumbnail Selector Bar */}
            <div className="offcanvas-carousel-tabs" role="tablist" aria-label="Featured navigation slides">
              {featuredStories.map((story, idx) => {
                const active = idx === carouselIndex;
                return (
                  <button
                    key={story.path}
                    type="button"
                    role="tab"
                    tabIndex={menuOpen ? 0 : -1}
                    aria-selected={active}
                    onClick={() => setCarouselIndex(idx)}
                    className={`offcanvas-carousel-tab ${
                      active ? "is-active" : ""
                    }`}
                  >
                    <span className="font-serif text-sm text-[var(--ink)]">
                      {story.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Full Directory & Office Details */}
          <div className="grid gap-6 content-between">
            <div>
              <p className="meta mb-3">
                {af ? "Instituutgids" : "Institute directory"}
              </p>
              <nav aria-label="Full navigation">
                <ul className="offcanvas-links-grid">
                  {featuredStories.map((story) => (
                    <li key={`nav-${story.path}`}>
                      <AppLink
                        href={story.path}
                        tabIndex={menuOpen ? 0 : -1}
                        aria-current={
                          isSameRoute(fullPath, story.path) ? "page" : undefined
                        }
                        onClick={() => setMenuOpen(false)}
                        className="offcanvas-dir-link font-medium"
                      >
                        <span>{story.title}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 opacity-60 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </AppLink>
                    </li>
                  ))}
                  {directoryLinks.map((item) => (
                    <li key={item.path}>
                      <AppLink
                        href={item.path}
                        tabIndex={menuOpen ? 0 : -1}
                        aria-current={
                          isSameRoute(fullPath, item.path) ? "page" : undefined
                        }
                        onClick={() => setMenuOpen(false)}
                        className="offcanvas-dir-link"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 opacity-55 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="glass-panel p-5 grid gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="grid gap-0.5 text-sm">
                  <span className="font-semibold text-[var(--ink)]">
                    Windhoek, Namibia
                  </span>
                  <a
                    href={`mailto:${OFFICE_CONTACT.email}`}
                    tabIndex={menuOpen ? 0 : -1}
                    className="text-[var(--ink-60)] hover:text-[var(--maroon-ink)] transition-colors"
                  >
                    {OFFICE_CONTACT.email}
                  </a>
                </div>
                <AppLink
                  href={applyHref}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="btn btn--sm"
                >
                  {af ? "Doen navraag" : "Enquire"}
                </AppLink>
              </div>

              <ul
                className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[var(--ink-60)]"
                aria-label="Social channels"
              >
                {SOCIAL_CHANNELS.map((ch) => (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={menuOpen ? 0 : -1}
                      className="hover:text-[var(--ink)] transition-colors"
                    >
                      {ch.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Search modal */}
      {searchOpen && (
        <div
          id="site-search-dialog"
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={af ? "Soek" : "Search"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div ref={searchPanelRef} className="search-panel">
            <form
              className="search-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (results.length > 0) {
                  const chosen = results[activeIndex] ?? results[0];
                  setSearchOpen(false);
                  navigate(chosen.path);
                }
              }}
            >
              <input
                ref={searchInputRef}
                type="search"
                role="searchbox"
                aria-label={af ? "Soek" : "Search"}
                className="search-input"
                placeholder={
                  af ? "Soek in die instituut" : "Search the institute"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (results.length === 0) return;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) => (prev + 1) % results.length);
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex(
                      (prev) => (prev - 1 + results.length) % results.length
                    );
                  }
                }}
              />
              {query.length > 0 && (
                <button
                  type="button"
                  className="search-close inline-flex items-center gap-1"
                  aria-label={af ? "Maak soek skoon" : "Clear search"}
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{af ? "Skoon" : "Clear"}</span>
                </button>
              )}
              <button
                type="button"
                className="search-close"
                onClick={() => setSearchOpen(false)}
              >
                {af ? "Sluit" : "Close"}
              </button>
            </form>

            {query.trim() === "" ? (
              <div className="mt-4 grid gap-3">
                <p className="text-sm text-[var(--ink)]">
                  {af
                    ? "Tik om alle bladsye te filter, of kies 'n bladsy hieronder."
                    : "Type to filter every page, or choose a section below."}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {primaryNav.slice(0, 5).map((item) => (
                    <AppLink
                      key={item.path}
                      href={item.path}
                      onClick={() => setSearchOpen(false)}
                      className="btn btn--outline btn--sm"
                    >
                      {item.label}
                    </AppLink>
                  ))}
                </div>
              </div>
            ) : results.length === 0 ? (
              <p className="text-[var(--ink)] py-4 text-sm">
                {af
                  ? `Geen resultate vir "${query}" nie.`
                  : `No pages matched "${query}".`}
              </p>
            ) : (
              <ul className="search-results">
                {results.map((item, idx) => (
                  <li key={item.id}>
                    <AppLink
                      href={item.path}
                      aria-current={idx === activeIndex ? "true" : undefined}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setSearchOpen(false)}
                    >
                      <span className="search-group">{item.group}</span>
                      <span className="search-title">{item.title}</span>
                      <span className="search-excerpt">{item.excerpt}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
