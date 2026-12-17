"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronDown, Moon, Phone, Sun } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import {
  INSTITUTIONS,
  OFFICE_CONTACT,
  SOCIAL_CHANNELS,
} from "../data/site";
import { writeConsent } from "../lib/consent";
import { STORY_MEDIA } from "../lib/media";
import { isSameRoute, toLocalePath } from "../lib/router";
import { ROUTE_META } from "../lib/titles";
import { SafeImage } from "./SafeImage";

function SocialGlyph({ label }: { label: string }) {
  switch (label) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
          <path d="M18.3 3h2.9l-6.4 7.3L22.3 21h-5.9l-4.6-6-5.3 6H3.6l6.8-7.8L3.3 3h6l4.2 5.5L18.3 3zm-1 16.2h1.6L8.4 4.7H6.7l10.6 14.5z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
          <path d="M6.5 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM4.8 10h3.3v9.5H4.8V10zm5.4 0h3.2v1.3h.1c.5-.9 1.6-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v4.8h-3.3v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3.3V10h-.7z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" aria-hidden="true">
          <path d="M16.6 5.8c.9 1.1 2.2 1.8 3.6 1.9v3.1c-1.4-.1-2.7-.5-3.9-1.3v6.2a5.5 5.5 0 1 1-4.8-5.4v3.2a2.4 2.4 0 1 0 1.6 2.3V3h3.2c0 1 .2 2 .3 2.8z" />
        </svg>
      );
  }
}

export function Footer() {
  const { fullPath, basePath, locale } = useRouter();
  const { toggleTheme } = useTheme();
  const af = locale === "af";
  const homeHref = af ? "/af" : "/";

  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  // Close popup accordion on outside click, Escape, or navigation
  useEffect(() => {
    setOpenGroup(null);
  }, [fullPath]);

  useEffect(() => {
    if (!openGroup) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openGroup]);

  const isKnownRoute =
    Boolean(ROUTE_META[basePath]) ||
    INSTITUTIONS.en.some((inst) => `/institutions/${inst.slug}` === basePath);
  const safeBasePath = isKnownRoute ? fullPath : "/";
  const enHref = toLocalePath(safeBasePath, "en");
  const afHref = toLocalePath(safeBasePath, "af");

  // Secondary / less attractive / utility / directory pages neatly tucked into popup accordions
  const accordionGroups = af
    ? [
        {
          id: "institute",
          title: "Instituut",
          links: [
            { label: "Oor ons", path: "/af/about" },
            { label: "Die Register", path: "/af/register" },
            { label: "Status", path: "/af/status" },
            { label: "Studenteportaal", path: "/af/portal" },
            { label: "Instellings", path: "/af/institutions" },
            { label: "Tangi", path: "/af/tangi" },
            { label: "Loopbane", path: "/af/careers" },
            { label: "Dankie", path: "/af/thanks" },
          ],
        },
        {
          id: "resources",
          title: "Argief & Hulp",
          links: [
            { label: "Navorsing", path: "/af/research" },
            { label: "Praktyk", path: "/af/practice" },
            { label: "Ondernemings", path: "/af/ventures" },
            { label: "Corner Spa (Voltooi)", path: "/af/corner-spa" },
            { label: "Aankondigings", path: "/af/announcements" },
            { label: "Blog", path: "/af/blog" },
            { label: "Handelsmerkregister", path: "/af/brand" },
            { label: "Gereelde vrae", path: "/af/faq" },
            { label: "Skakels", path: "/af/links" },
            { label: "Kontak ons", path: "/af/contact" },
          ],
        },
        {
          id: "legal",
          title: "Regsinligting",
          links: [
            { label: "Voorwaardes", path: "/af/legal/terms" },
            { label: "Privaatheidsbeleid", path: "/af/legal/privacy" },
            { label: "Koekiebeleid", path: "/af/legal/cookies" },
            { label: "Terugbetalingsbeleid", path: "/af/legal/refund-policy" },
            { label: "Toeganklikheid", path: "/af/legal/accessibility" },
          ],
        },
      ]
    : [
        {
          id: "institute",
          title: "Institute",
          links: [
            { label: "About", path: "/about" },
            { label: "The Register", path: "/register" },
            { label: "Status", path: "/status" },
            { label: "Student Portal", path: "/portal" },
            { label: "Institutions", path: "/institutions" },
            { label: "Tangi", path: "/tangi" },
            { label: "Careers", path: "/careers" },
            { label: "Thank you", path: "/thanks" },
          ],
        },
        {
          id: "resources",
          title: "Archive & Help",
          links: [
            { label: "Research", path: "/research" },
            { label: "Practice", path: "/practice" },
            { label: "Ventures", path: "/ventures" },
            { label: "Corner Spa (Completed)", path: "/corner-spa" },
            { label: "Announcements", path: "/announcements" },
            { label: "Blog", path: "/blog" },
            { label: "Brand Register", path: "/brand" },
            { label: "FAQs", path: "/faq" },
            { label: "Links", path: "/links" },
            { label: "Contact Us", path: "/contact" },
          ],
        },
        {
          id: "legal",
          title: "Legal",
          links: [
            { label: "Terms & Conditions", path: "/legal/terms" },
            { label: "Privacy Policy", path: "/legal/privacy" },
            { label: "Cookie Policy", path: "/legal/cookies" },
            { label: "Refund Policy", path: "/legal/refund-policy" },
            { label: "Accessibility", path: "/legal/accessibility" },
          ],
        },
      ];

  const primarySocials = SOCIAL_CHANNELS.slice(0, 6);

  const handleBackToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="site-footer" aria-label={af ? "Voetskrif" : "Site footer"}>
      {/* Namib Dune + Wild Oryx Horizon dissolving seamlessly into page canvas above */}
      <div className="foot-backdrop" aria-hidden="true">
        <SafeImage
          src={STORY_MEDIA.oryxDuneFooter}
          alt=""
          className="foot-backdrop-img"
          loading="eager"
          sizes="100vw"
        />
        <div className="foot-backdrop-fade" />
      </div>

      {/* Tucked Ultra-Minimalist Dock Matching Header Restraint */}
      <div className="foot-card-shell">
        <div ref={dockRef} className="foot-dock">
          <div className="foot-dock-main">
            <div className="foot-dock-brand">
              <AppLink
                href={homeHref}
                aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
                className="inline-flex items-center w-fit min-h-[2.75rem]"
              >
                <SafeImage
                  src="/brand/oryx-lockup-ivory.svg"
                  alt="Oryx Polytechnic Institute logo"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </AppLink>
              <span className="foot-dock-sub">
                {af
                  ? "Windhoek · Advies & Navorsing"
                  : "Windhoek · Counsel & Research"}
              </span>
            </div>

            <nav
              aria-label={af ? "Voetskrifnavigasie" : "Footer"}
              className="foot-accordion-row"
            >
              {accordionGroups.map((group) => {
                const isOpen = openGroup === group.id;
                const panelId = `foot-panel-${group.id}`;
                return (
                  <div key={group.id} className="foot-accordion-item">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenGroup((prev) =>
                          prev === group.id ? null : group.id
                        )
                      }
                      className="foot-accordion-btn"
                    >
                      <span>{group.title}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-label={group.title}
                        className="foot-accordion-popup"
                      >
                        <ul className="foot-accordion-list">
                          {group.links.map((item) => (
                            <li key={item.path}>
                              <AppLink
                                href={item.path}
                                aria-current={
                                  isSameRoute(fullPath, item.path)
                                    ? "page"
                                    : undefined
                                }
                                onClick={() => setOpenGroup(null)}
                                className="foot-accordion-link"
                              >
                                {item.label}
                              </AppLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <a
              href={OFFICE_CONTACT.phoneHref}
              className="foot-phone-link"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span className="tnum">{OFFICE_CONTACT.phoneDisplay}</span>
            </a>
          </div>

          <div className="foot-bottom-bar">
            <div className="foot-bottom-controls">
              <span className="foot-bottom-copy">
                © 2026 Oryx Polytechnic Institute
              </span>

              <button
                type="button"
                onClick={() => writeConsent(null)}
                className="foot-bottom-btn"
              >
                {af ? "Koekie-instellings" : "Cookie settings"}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="foot-bottom-btn"
              >
                <span className="hidden dark:inline-flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{af ? "Ligte tema" : "Light"}</span>
                </span>
                <span className="inline-flex dark:hidden items-center gap-1.5">
                  <Moon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{af ? "Donker tema" : "Dark"}</span>
                </span>
              </button>

              <div
                className="foot-lang-switch"
                role="group"
                aria-label={af ? "Taal" : "Language"}
              >
                <AppLink
                  href={enHref}
                  aria-current={locale === "en" ? "true" : undefined}
                  className="foot-lang-btn"
                >
                  EN
                </AppLink>
                <span className="opacity-45" aria-hidden="true">
                  /
                </span>
                <AppLink
                  href={afHref}
                  aria-current={locale === "af" ? "true" : undefined}
                  className="foot-lang-btn"
                >
                  AF
                </AppLink>
              </div>

              <button
                type="button"
                onClick={handleBackToTop}
                className="foot-bottom-btn"
                aria-label={af ? "Terug na bo" : "Back to top"}
              >
                <span>{af ? "Na bo" : "Top"}</span>
                <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <ul
              className="foot-social-icons"
              aria-label={af ? "Sosiale kanale" : "Social channels"}
            >
              {primarySocials.map((ch) => (
                <li key={ch.label}>
                  <a
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ch.label}
                    title={ch.label}
                    className="foot-social-icon-link"
                  >
                    <SocialGlyph label={ch.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
