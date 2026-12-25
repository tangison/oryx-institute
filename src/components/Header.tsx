"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Moon, Search, Sun, X } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import {
  INSTITUTIONS,
  OFFICE_CONTACT,
  PRIMARY_NAV,
  SEARCH_INDEX,
  SOCIAL_CHANNELS,
} from "../data/site";
import { trackEvent } from "../lib/analytics";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import { STORY_MEDIA } from "../lib/media";
import { isSameRoute, toLocalePath } from "../lib/router";
import { searchEntries } from "../lib/search";
import { ROUTE_META } from "../lib/titles";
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
  const { fullPath, basePath, locale, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const darkActive = hydrated && theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const prevMenuOpen = useRef(false);
  const prevSearchOpen = useRef(false);
  const skipTriggerFocusRef = useRef(false);

  const primaryNav = PRIMARY_NAV[locale];

  const results = useMemo(
    () => searchEntries(SEARCH_INDEX, query, locale),
    [query, locale]
  );

  // Track top-scroll state for seamless transparent-at-top hero headers
  useEffect(() => {
    const syncScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [fullPath]);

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

  // Close drawers when route changes without pulling focus back to header buttons
  useEffect(() => {
    skipTriggerFocusRef.current = true;
    setMenuOpen(false);
    setSearchOpen(false);
  }, [fullPath]);

  // Scroll lock, whole-site push-state synchronization, and background inert isolation
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const shell = document.querySelector<HTMLElement>(".page-push-shell");
    const isModalOpen = menuOpen || searchOpen;

    html.dataset.menuOpen = menuOpen ? "true" : "false";

    if (isModalOpen) {
      body.classList.add("menu-locked");
      html.classList.add("scroll-locked");
      if (shell) {
        shell.inert = true;
        shell.setAttribute("aria-hidden", "true");
      }
    } else {
      body.classList.remove("menu-locked");
      html.classList.remove("scroll-locked");
      if (shell) {
        shell.inert = false;
        shell.removeAttribute("aria-hidden");
      }
    }

    return () => {
      html.dataset.menuOpen = "false";
      html.classList.remove("scroll-locked");
      body.classList.remove("menu-locked");
      if (shell) {
        shell.inert = false;
        shell.removeAttribute("aria-hidden");
      }
    };
  }, [menuOpen, searchOpen]);

  // Debounced tracking for zero-result site searches
  useEffect(() => {
    const trimmed = query.trim();
    if (!searchOpen || trimmed.length < 2 || results.length > 0) return;
    const timer = window.setTimeout(() => {
      trackEvent("search_zero_results", { locale, length: trimmed.length });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [searchOpen, query, results.length, locale]);

  // Reset highlighted search result when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query, locale]);

  // Keyboard shortcuts for Search, Escape, and Focus Trapping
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

  // Keep active search result visible when stepping via Arrow keys / Home / End
  useEffect(() => {
    if (!searchOpen || results.length === 0) return;
    const activeItem = results[activeIndex];
    if (!activeItem) return;
    document
      .getElementById(`search-opt-${activeItem.id}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, searchOpen, results]);

  // Focus management for Search modal
  useEffect(() => {
    if (searchOpen) {
      skipTriggerFocusRef.current = false;
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 30);
      prevSearchOpen.current = true;
      return () => window.clearTimeout(timer);
    }
    setQuery("");
    if (prevSearchOpen.current && !skipTriggerFocusRef.current) {
      searchTriggerRef.current?.focus();
    }
    prevSearchOpen.current = false;
  }, [searchOpen]);

  // Focus management for full-page editorial menu
  useEffect(() => {
    if (menuOpen) {
      skipTriggerFocusRef.current = false;
      const timer = window.setTimeout(() => {
        menuCloseRef.current?.focus();
      }, 60);
      prevMenuOpen.current = true;
      return () => window.clearTimeout(timer);
    }
    if (prevMenuOpen.current && !skipTriggerFocusRef.current) {
      menuTriggerRef.current?.focus();
    }
    prevMenuOpen.current = false;
  }, [menuOpen]);

  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const homeHref = af ? "/af" : "/";
  const portalHref = `${prefix}/portal`;
  const applyHref = `${prefix}/apply`;

  const isDarkHeroRoute = basePath === "/" || basePath === "/portal";
  const overHero = isDarkHeroRoute && !scrolled;

  const isKnownRoute =
    Boolean(ROUTE_META[basePath]) ||
    INSTITUTIONS.en.some((inst) => `/institutions/${inst.slug}` === basePath);
  const safeBasePath = isKnownRoute ? fullPath : "/";
  const enHref = toLocalePath(safeBasePath, "en");
  const afHref = toLocalePath(safeBasePath, "af");

  // Ultra-minimalist core routes inside the full-page menu
  const coreNavLinks = [
    { label: af ? "Navorsing" : "Research", path: `${prefix}/research` },
    { label: af ? "Praktyk" : "Practice", path: `${prefix}/practice` },
    { label: af ? "Ondernemings" : "Ventures", path: `${prefix}/ventures` },
    { label: af ? "Aankondigings" : "Announcements", path: `${prefix}/announcements` },
  ];

  const quietUtilityLinks = [
    { label: af ? "Oor ons" : "About", path: `${prefix}/about` },
    { label: af ? "Portaal" : "Portal", path: portalHref },
    { label: af ? "Kontak" : "Contact", path: `${prefix}/contact` },
  ];

  const featuredHighlights = af
    ? [
        {
          kicker: "Navorsing",
          title: "Navorsingsnotas 1 tot 4",
          path: "/af/research",
          image: STORY_MEDIA.oryxPaulusResearch,
          alt: "Paulus hersien ’n notaboek en maroen linne-navorsingsband op ’n kalksteenlessenaar",
        },
        {
          kicker: "Praktyk",
          title: "Die Eienaar se Lessenaars en Marknavorsing",
          path: "/af/practice",
          image: STORY_MEDIA.oryxJohannesCounsel,
          alt: "Johannes bespreek ’n grootboek in ’n maroen leerlêer met ’n sake-eienaar",
        },
        {
          kicker: "Ondernemings",
          title: "Corner Spa-projek voltooi",
          path: "/af/ventures",
          image: STORY_MEDIA.oryxBrandedArchive,
          alt: "Maroen linne-monografieë en roomkleurige argiefboks met maroen lint op travertyn",
        },
      ]
    : [
        {
          kicker: "Research",
          title: "Research Notes 1 to 4",
          path: "/research",
          image: STORY_MEDIA.oryxPaulusResearch,
          alt: "Paulus reviewing an open notebook and maroon linen research volume on a limestone desk",
        },
        {
          kicker: "Practice",
          title: "Owner's Desk & Market R&D",
          path: "/practice",
          image: STORY_MEDIA.oryxJohannesCounsel,
          alt: "Johannes reviewing a ledger in a maroon leather folio across an oak table",
        },
        {
          kicker: "Ventures",
          title: "Completed Corner Spa record",
          path: "/ventures",
          image: STORY_MEDIA.oryxBrandedArchive,
          alt: "Maroon linen monographs and cream archival box tied with maroon grosgrain ribbon",
        },
      ];

  const menuSocials = SOCIAL_CHANNELS.filter((ch) =>
    ["LinkedIn", "Instagram", "X"].includes(ch.label)
  );

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      {/* Palantir-style Zero-Text Floating Glass Header (desktop: logo + CTA + paired tools; mobile: huge centered logo only) */}
      <header
        className="site-header"
        data-hero-top={overHero ? "true" : "false"}
        data-scrolled={scrolled ? "true" : "false"}
        inert={menuOpen || searchOpen}
        aria-hidden={menuOpen || searchOpen ? true : undefined}
      >
        <a href="#main" className="skip-link">
          {af ? "Spring na inhoud" : "Skip to content"}
        </a>

        <div className="header-bar">
          <AppLink
            href={homeHref}
            aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
            className="header-logo-link shrink-0 flex items-center justify-center lg:justify-start"
          >
            {overHero ? (
              <SafeImage
                src="/brand/oryx-lockup-ivory.svg"
                alt="Oryx Polytechnic Institute logo"
                className="header-logo-img object-contain"
                loading="eager"
              />
            ) : (
              <>
                <SafeImage
                  src="/brand/oryx-lockup.svg"
                  alt="Oryx Polytechnic Institute logo"
                  className="header-logo-img object-contain logo-theme-light"
                  loading="eager"
                />
                <SafeImage
                  src="/brand/oryx-lockup-ivory.svg"
                  alt="Oryx Polytechnic Institute logo"
                  className="header-logo-img object-contain logo-theme-dark"
                  loading="eager"
                />
              </>
            )}
          </AppLink>

          <div className="header-tools hidden lg:flex items-center gap-2.5">
            <AppLink href={applyHref} className="header-cta-btn">
              {af ? "Begin ’n brief" : "Start a brief"}
            </AppLink>

            <div className="header-icon-group">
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
                <Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <span className="header-icon-divider" aria-hidden="true" />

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
        </div>
      </header>

      {/* Mobile Floating Bottom Thumb-Zone Navigation Dock (matches Palantir mobile ergonomics) */}
      <nav
        aria-label={af ? "Mobiele navigasie" : "Mobile navigation"}
        className="mobile-bottom-dock lg:hidden"
        inert={menuOpen || searchOpen}
        aria-hidden={menuOpen || searchOpen ? true : undefined}
      >
        <div className="mobile-dock-group">
          <button
            type="button"
            className="mobile-dock-icon-btn"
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

          <span className="mobile-dock-divider" aria-hidden="true" />

          <button
            type="button"
            className="mobile-dock-icon-btn"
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
        </div>

        <AppLink href={applyHref} className="mobile-dock-cta">
          {af ? "Begin ’n brief" : "Start a brief"}
        </AppLink>
      </nav>

      {/* Full-Page Push-In Ultra-Minimalist Menu */}
      <div
        ref={menuPanelRef}
        id="site-menu-dialog"
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        aria-label={af ? "Webwerfkieslys" : "Site navigation"}
        className="menu-canvas"
        data-open={menuOpen ? "true" : "false"}
      >
        {/* Top Bar aligned to shell */}
        <div className="menu-canvas-head">
          <div className="menu-canvas-head-inner shell">
            <AppLink
              href={homeHref}
              onClick={() => {
                skipTriggerFocusRef.current = true;
                setMenuOpen(false);
              }}
              tabIndex={menuOpen ? 0 : -1}
              aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
              className="flex items-center shrink-0 min-h-[2.75rem]"
            >
              <SafeImage
                src="/brand/oryx-lockup-ivory.svg"
                alt="Oryx Polytechnic Institute logo"
                className="h-9 sm:h-10 w-auto object-contain"
                loading="eager"
              />
            </AppLink>

            <div className="flex items-center gap-2 sm:gap-3">
              <div
                className="menu-canvas-lang"
                role="group"
                aria-label={af ? "Taal" : "Language"}
              >
                <AppLink
                  href={enHref}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={locale === "en" ? "true" : undefined}
                  onClick={() => {
                    skipTriggerFocusRef.current = true;
                    setMenuOpen(false);
                  }}
                  className="menu-canvas-lang-item"
                >
                  EN
                </AppLink>
                <span className="text-white/25" aria-hidden="true">
                  /
                </span>
                <AppLink
                  href={afHref}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={locale === "af" ? "true" : undefined}
                  onClick={() => {
                    skipTriggerFocusRef.current = true;
                    setMenuOpen(false);
                  }}
                  className="menu-canvas-lang-item"
                >
                  AF
                </AppLink>
              </div>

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
                className="menu-canvas-icon-btn"
              >
                <Sun
                  className="hidden dark:block w-4 h-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <Moon
                  className="block dark:hidden w-4 h-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              <button
                ref={menuCloseRef}
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                aria-expanded={menuOpen}
                aria-controls="site-menu-dialog"
                onClick={() => setMenuOpen(false)}
                aria-label={af ? "Sluit kieslys" : "Close menu"}
                className="menu-canvas-icon-btn"
              >
                <X className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Center Balanced Editorial Composition */}
        <div className="menu-canvas-body">
          <div className="shell w-full">
            <div className="menu-canvas-grid">
              {/* Primary Navigation Zone */}
              <div className="menu-canvas-nav-col">
                <nav aria-label={af ? "Hoofafdelings" : "Primary sections"}>
                  <ul className="menu-canvas-primary-list">
                    {coreNavLinks.map((item) => (
                      <li key={item.path}>
                        <AppLink
                          href={item.path}
                          tabIndex={menuOpen ? 0 : -1}
                          aria-current={
                            isSameRoute(fullPath, item.path) ? "page" : undefined
                          }
                          onClick={() => {
                            skipTriggerFocusRef.current = true;
                            setMenuOpen(false);
                          }}
                          className="menu-canvas-primary-link"
                        >
                          {item.label}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="menu-canvas-actions">
                  <AppLink
                    href={`${prefix}/apply`}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => {
                      skipTriggerFocusRef.current = true;
                      setMenuOpen(false);
                    }}
                    className="btn btn--cream"
                  >
                    {af ? "Doen navraag" : "Enquire"}
                  </AppLink>

                  <ul className="menu-canvas-utility-links">
                    {quietUtilityLinks.map((item) => (
                      <li key={item.path}>
                        <AppLink
                          href={item.path}
                          tabIndex={menuOpen ? 0 : -1}
                          aria-current={
                            isSameRoute(fullPath, item.path) ? "page" : undefined
                          }
                          onClick={() => {
                            skipTriggerFocusRef.current = true;
                            setMenuOpen(false);
                          }}
                          className="menu-canvas-sub-link"
                        >
                          {item.label}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Zone: Three Quiet Editorial Highlights */}
              <div className="menu-canvas-highlights">
                {featuredHighlights.map((story) => (
                  <AppLink
                    key={story.path}
                    href={story.path}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => {
                      skipTriggerFocusRef.current = true;
                      setMenuOpen(false);
                    }}
                    className="menu-canvas-story"
                  >
                    <div className="menu-canvas-story-thumb">
                      <SafeImage
                        src={story.image}
                        alt={story.alt}
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                    </div>
                    <div className="menu-canvas-story-copy">
                      <span className="menu-canvas-story-kicker">
                        {story.kicker}
                      </span>
                      <span className="menu-canvas-story-title">
                        {story.title}
                      </span>
                    </div>
                    <ArrowRight
                      className="menu-canvas-story-arr w-4 h-4 shrink-0"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </AppLink>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Strip */}
        <div className="menu-canvas-foot">
          <div className="menu-canvas-foot-inner shell">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[var(--on-dark-75)]">
              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                tabIndex={menuOpen ? 0 : -1}
                className="inline-flex items-center min-h-[2.75rem] lg:min-h-[2rem] hover:text-[var(--on-dark)] transition-colors"
              >
                {OFFICE_CONTACT.email}
              </a>
              <a
                href={OFFICE_CONTACT.phoneHref}
                tabIndex={menuOpen ? 0 : -1}
                className="inline-flex items-center min-h-[2.75rem] lg:min-h-[2rem] tnum hover:text-[var(--on-dark)] transition-colors"
              >
                {OFFICE_CONTACT.phoneDisplay}
              </a>
            </div>

            <ul
              className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[var(--on-dark-75)]"
              aria-label={af ? "Sosiale kanale" : "Social channels"}
            >
              {menuSocials.map((ch) => (
                <li key={ch.label}>
                  <a
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                    className="inline-flex items-center min-h-[2.75rem] lg:min-h-[2rem] hover:text-[var(--on-dark)] transition-colors"
                  >
                    {ch.label}
                  </a>
                </li>
              ))}
            </ul>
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
                  skipTriggerFocusRef.current = true;
                  setSearchOpen(false);
                  navigate(chosen.path);
                }
              }}
            >
              <input
                ref={searchInputRef}
                type="search"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded={query.trim() !== "" && results.length > 0}
                aria-controls="site-search-results"
                aria-activedescendant={
                  query.trim() !== "" && results[activeIndex]
                    ? `search-opt-${results[activeIndex].id}`
                    : undefined
                }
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
                  } else if (e.key === "Home") {
                    e.preventDefault();
                    setActiveIndex(0);
                  } else if (e.key === "End") {
                    e.preventDefault();
                    setActiveIndex(results.length - 1);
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
                      onClick={() => {
                        skipTriggerFocusRef.current = true;
                        setSearchOpen(false);
                      }}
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
              <ul
                id="site-search-results"
                role="listbox"
                aria-label={af ? "Soekresultate" : "Search results"}
                className="search-results"
              >
                {results.map((item, idx) => (
                  <li key={item.id} role="presentation">
                    <AppLink
                      id={`search-opt-${item.id}`}
                      href={item.path}
                      role="option"
                      aria-selected={idx === activeIndex}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        skipTriggerFocusRef.current = true;
                        setSearchOpen(false);
                      }}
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
