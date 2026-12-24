"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Moon, Search, Sun, X } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import {
  INSTITUTIONS,
  OFFICE_CONTACT,
  PRIMARY_NAV,
  SEARCH_INDEX,
} from "../data/site";
import { trackEvent } from "../lib/analytics";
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

  // Sync top-scroll state and lightweight scroll progress hairline
  useEffect(() => {
    let rafId = 0;
    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 28);
      const bar = progressBarRef.current;
      if (bar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncScroll);
    };
    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [fullPath]);

  // Close overlays on route change without pulling focus back to header triggers
  useEffect(() => {
    skipTriggerFocusRef.current = true;
    setMenuOpen(false);
    setSearchOpen(false);
  }, [fullPath]);

  // Scroll lock and background inert isolation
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

  // Debounced zero-result search tracking
  useEffect(() => {
    const trimmed = query.trim();
    if (!searchOpen || trimmed.length < 2 || results.length > 0) return;
    const timer = window.setTimeout(() => {
      trackEvent("search_zero_results", { locale, length: trimmed.length });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [searchOpen, query, results.length, locale]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, locale]);

  // Keyboard shortcuts: Esc close, Cmd/Ctrl+K search, Tab focus trap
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

  // Keep active search option in view
  useEffect(() => {
    if (!searchOpen || results.length === 0) return;
    const activeItem = results[activeIndex];
    if (!activeItem) return;
    document
      .getElementById(`search-opt-${activeItem.id}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, searchOpen, results]);

  // Focus management for Search dialog
  useEffect(() => {
    if (searchOpen) {
      skipTriggerFocusRef.current = false;
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 30);
      prevSearchOpen.current = true;
      return () => window.clearTimeout(timer);
    }
    setQuery("");
    if (prevSearchOpen.current && !skipTriggerFocusRef.current) {
      menuTriggerRef.current?.focus();
    }
    prevSearchOpen.current = false;
  }, [searchOpen]);

  // Focus management for full-screen glass navigation overlay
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
  const applyHref = `${prefix}/apply`;

  const isDarkHeroRoute = basePath === "/" || basePath === "/portal";
  const overHero = isDarkHeroRoute && !scrolled;

  const isKnownRoute =
    Boolean(ROUTE_META[basePath]) ||
    INSTITUTIONS.en.some((inst) => `/institutions/${inst.slug}` === basePath);
  const safeBasePath = isKnownRoute ? fullPath : "/";
  const enHref = toLocalePath(safeBasePath, "en");
  const afHref = toLocalePath(safeBasePath, "af");

  // Palantir small-caps desktop navigation (max 5 links + 1 solid borderless CTA)
  const desktopNavLinks = [
    { label: af ? "Praktyk" : "Practice", path: `${prefix}/practice` },
    { label: af ? "Navorsing" : "Research", path: `${prefix}/research` },
    { label: af ? "Register" : "Register", path: `${prefix}/register` },
    { label: af ? "Status" : "Status", path: `${prefix}/status` },
    { label: af ? "Vrae" : "FAQ", path: `${prefix}/faq` },
  ];

  // Numbered full-screen glass overlay navigation (01–06)
  const overlayLinks = [
    { num: "01", label: af ? "Praktyk" : "Practice", path: `${prefix}/practice` },
    { num: "02", label: af ? "Navorsing" : "Research", path: `${prefix}/research` },
    { num: "03", label: af ? "Register" : "Register", path: `${prefix}/register` },
    { num: "04", label: af ? "Status" : "Status", path: `${prefix}/status` },
    { num: "05", label: af ? "Vrae" : "FAQ", path: `${prefix}/faq` },
    { num: "06", label: af ? "Kry ’n kwotasie" : "Get a quote", path: applyHref },
  ];

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress-bar" />
      </div>

      {/* Palantir-anatomy fixed header: Emblem MARK ONLY (no wordmark text); 3-zone mobile bar */}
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
          {/* Mobile left: 48px burger morphing to X */}
          <button
            ref={menuTriggerRef}
            type="button"
            className="header-mobile-burger"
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

          {/* Emblem MARK ONLY — centred huge on mobile (56px / 52px <480px), left on desktop (40px) */}
          <AppLink
            href={homeHref}
            aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
            className="header-logo-link shrink-0"
          >
            {overHero ? (
              <SafeImage
                src="/brand/oryx-emblem-ivory.svg"
                alt="Oryx Polytechnic Institute emblem"
                className="header-logo-img object-contain"
                loading="eager"
              />
            ) : (
              <>
                <SafeImage
                  src="/brand/oryx-emblem.svg"
                  alt="Oryx Polytechnic Institute emblem"
                  className="header-logo-img object-contain logo-theme-light"
                  loading="eager"
                />
                <SafeImage
                  src="/brand/oryx-emblem-ivory.svg"
                  alt="Oryx Polytechnic Institute emblem"
                  className="header-logo-img object-contain logo-theme-dark"
                  loading="eager"
                />
              </>
            )}
          </AppLink>

          {/* Mobile right: compact borderless CTA */}
          <AppLink href={applyHref} className="header-mobile-cta">
            {af ? "Kwotasie" : "Quote"}
          </AppLink>

          {/* Desktop right: small-caps nav + ONE borderless solid CTA */}
          <nav
            aria-label={af ? "Hoofnavigasie" : "Primary navigation"}
            className="header-desktop-nav"
          >
            {desktopNavLinks.map((item) => (
              <AppLink
                key={item.path}
                href={item.path}
                aria-current={isSameRoute(fullPath, item.path) ? "page" : undefined}
                className="header-nav-link"
              >
                {item.label}
              </AppLink>
            ))}
            <AppLink href={applyHref} className="header-cta-btn">
              {af ? "Kry ’n kwotasie" : "Get a quote"}
            </AppLink>
          </nav>
        </div>
      </header>

      {/* Full-screen light-glass navigation overlay (staggered rise, maroon numerals 01–06) */}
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
        <div className="menu-canvas-head">
          <div className="menu-canvas-head-inner">
            <button
              ref={menuCloseRef}
              type="button"
              tabIndex={menuOpen ? 0 : -1}
              aria-expanded={menuOpen}
              aria-controls="site-menu-dialog"
              onClick={() => setMenuOpen(false)}
              aria-label={af ? "Sluit kieslys" : "Close menu"}
              className="menu-canvas-icon-btn"
              data-open="true"
            >
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>

            <AppLink
              href={homeHref}
              onClick={() => {
                skipTriggerFocusRef.current = true;
                setMenuOpen(false);
              }}
              tabIndex={menuOpen ? 0 : -1}
              aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
              className="header-logo-link justify-self-center"
            >
              <SafeImage
                src="/brand/oryx-emblem.svg"
                alt="Oryx Polytechnic Institute emblem"
                className="header-logo-img object-contain logo-theme-light"
                loading="eager"
              />
              <SafeImage
                src="/brand/oryx-emblem-ivory.svg"
                alt="Oryx Polytechnic Institute emblem"
                className="header-logo-img object-contain logo-theme-dark"
                loading="eager"
              />
            </AppLink>

            <div className="flex items-center justify-self-end gap-1">
              <button
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  setSearchOpen(true);
                }}
                aria-label={af ? "Soek op webwerf" : "Search site"}
                className="menu-canvas-icon-btn"
              >
                <Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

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
            </div>
          </div>
        </div>

        <div className="menu-canvas-body">
          <div className="shell w-full">
            <nav aria-label={af ? "Hoofafdelings" : "Primary sections"}>
              <ul className="menu-canvas-list">
                {overlayLinks.map((item) => (
                  <li key={item.path} className="menu-canvas-item">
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
                      <span className="menu-canvas-num">{item.num}</span>
                      <span>{item.label}</span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="menu-canvas-foot">
          <div className="menu-canvas-foot-inner">
            <span>
              {af
                ? "Ma–Vr 08:00–17:00 CAT · Windhoek"
                : "Mon–Fri 08:00–17:00 CAT · Windhoek"}
            </span>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div
                className="menu-canvas-lang"
                role="group"
                aria-label={af ? "Taal" : "Language"}
              >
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
                  Afrikaans
                </AppLink>
                <span aria-hidden="true">/</span>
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
                  English
                </AppLink>
              </div>
              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                tabIndex={menuOpen ? 0 : -1}
                className="hover:text-[var(--maroon)] transition-colors"
              >
                {OFFICE_CONTACT.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Search modal (accessible via Cmd/Ctrl+K or overlay search icon) */}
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
                      className="btn btn--glass btn--sm"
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
