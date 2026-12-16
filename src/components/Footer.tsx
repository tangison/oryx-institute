"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Minus, Moon, Plus, Sun } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import {
  FOOTER_GROUPS,
  INSTITUTIONS,
  OFFICE_CONTACT,
  SOCIAL_CHANNELS,
} from "../data/site";
import { writeConsent } from "../lib/consent";
import { toLocalePath } from "../lib/router";
import { ROUTE_META } from "../lib/titles";
import { SafeImage } from "./SafeImage";

export function Footer() {
  const { fullPath, basePath, locale } = useRouter();
  const { toggleTheme } = useTheme();
  const af = locale === "af";
  const homeHref = af ? "/af" : "/";
  const prefix = af ? "/af" : "";
  const footerGroups = FOOTER_GROUPS[locale];
  const directoryGroups = footerGroups.slice(0, 4);

  const [openGroup, setOpenGroup] = useState<number | null>(0);

  const isKnownRoute =
    Boolean(ROUTE_META[basePath]) ||
    INSTITUTIONS.en.some((inst) => `/institutions/${inst.slug}` === basePath);
  const safeBasePath = isKnownRoute ? fullPath : "/";
  const enHref = toLocalePath(safeBasePath, "en");
  const afHref = toLocalePath(safeBasePath, "af");

  const handleBackToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const toggleGroup = (idx: number) => {
    setOpenGroup((prev) => (prev === idx ? null : idx));
  };

  return (
    <footer className="site-footer">
      {/* Image-derived tonal hairline */}
      <div className="spectrum-hairline" aria-hidden="true" />

      {/* Quiet Top Strip */}
      <div className="foot-ribbon">
        <div className="foot-ribbon-inner">
          <p className="foot-ribbon-title">
            {af
              ? "'n Politegniese instituut vir Namibië"
              : "A polytechnic for Namibia"}
          </p>
          <div className="foot-ribbon-links">
            <AppLink href={`${prefix}/apply`} className="foot-ribbon-link">
              {af ? "Vra omvang aan" : "Request scope"}
            </AppLink>
            <AppLink href={`${prefix}/portal`} className="foot-ribbon-link">
              {af ? "Studenteportaal" : "Student portal"}
            </AppLink>
            <AppLink href={`${prefix}/contact`} className="foot-ribbon-link">
              {af ? "Kontak kantoor" : "Contact office"}
            </AppLink>
          </div>
        </div>
      </div>

      {/* Main Compact Basalt Institutional Frame */}
      <div className="foot-canvas">
        <div className="foot-watermark" aria-hidden="true">
          <SafeImage
            src="/brand/oryx-emblem-ivory.svg"
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        <div className="foot-main">
          <div className="foot-grid">
            {/* Zone 1: Institutional Crest & Mandate */}
            <div className="foot-brand">
              <AppLink
                href={homeHref}
                aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
                className="inline-block w-fit"
              >
                <SafeImage
                  src="/brand/oryx-lockup-ivory.svg"
                  alt="Oryx Polytechnic Institute logo"
                  className="h-11 md:h-12 w-auto object-contain"
                />
              </AppLink>
              <p className="text-xs sm:text-sm text-[var(--on-dark-75)] max-w-[28ch] leading-relaxed">
                {af
                  ? "Namibiese besigheidsadvies, marknavorsing en bedrywige ondernemings in Windhoek."
                  : "Namibian business counsel, market research and live Windhoek ventures."}
              </p>
              <ul
                className="flex flex-wrap items-center gap-x-3.5 gap-y-0.5 max-w-[17rem]"
                aria-label={af ? "Sosiale kanale" : "Social channels"}
              >
                {SOCIAL_CHANNELS.map((ch) => (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="foot-social-link"
                    >
                      {ch.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zone 2: Interactive Accordion Directory (Desktop & Mobile) */}
            <nav
              aria-label={af ? "Voetskrifnavigasie" : "Footer"}
              className="foot-accordion"
            >
              {directoryGroups.map((group, idx) => {
                const isOpen = openGroup === idx;
                const listId = `foot-acc-panel-${idx}`;
                return (
                  <div
                    key={group.title}
                    className="foot-acc-item"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <h2 className="foot-acc-heading">
                      <button
                        type="button"
                        className="foot-acc-trigger"
                        aria-expanded={isOpen}
                        aria-controls={listId}
                        onClick={() => toggleGroup(idx)}
                      >
                        <span className="foot-acc-title-wrap">
                          <span className="foot-acc-index tnum">
                            0{idx + 1}
                          </span>
                          <span className="foot-col-title">{group.title}</span>
                        </span>
                        <span className="foot-acc-meta">
                          <span className="foot-acc-count tnum">
                            {group.links.length}
                          </span>
                          {isOpen ? (
                            <Minus
                              className="w-3.5 h-3.5 text-[var(--brass)] shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Plus
                              className="w-3.5 h-3.5 text-[var(--on-dark-75)] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>
                    </h2>
                    <div
                      id={listId}
                      className="foot-acc-panel"
                      aria-hidden={!isOpen}
                    >
                      <div className="foot-acc-panel-inner">
                        <ul className="foot-col-list">
                          {group.links.map((item) => (
                            <li key={`${group.title}-${item.label}`}>
                              {item.external ? (
                                <a
                                  href={item.path}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={isOpen ? 0 : -1}
                                  className="foot-col-link inline-flex items-center gap-1"
                                >
                                  <span>{item.label}</span>
                                  <ArrowUpRight
                                    className="w-3 h-3 opacity-65 shrink-0"
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : (
                                <AppLink
                                  href={item.path}
                                  tabIndex={isOpen ? 0 : -1}
                                  className="foot-col-link"
                                >
                                  {item.label}
                                </AppLink>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>

            {/* Zone 3: Windhoek Office Desk */}
            <div className="foot-office">
              <h2 className="foot-col-title">
                {af ? "Kantoor en kontak" : "Contact office"}
              </h2>
              <div className="grid gap-0.5 text-sm">
                <p className="text-[var(--on-dark)] font-medium">
                  Windhoek, Namibia
                </p>
                <a
                  href={`mailto:${OFFICE_CONTACT.email}`}
                  className="foot-contact-link"
                >
                  {OFFICE_CONTACT.email}
                </a>
                <a
                  href={OFFICE_CONTACT.phoneHref}
                  aria-label={
                    af
                      ? `Skakel Oryx Instituut by ${OFFICE_CONTACT.phoneDisplay}`
                      : `Call Oryx Institute on ${OFFICE_CONTACT.phoneDisplay}`
                  }
                  className="foot-contact-link tnum"
                >
                  {OFFICE_CONTACT.phoneDisplay}
                </a>
              </div>
              <p className="text-xs text-[var(--on-dark-75)] leading-relaxed max-w-[28ch] pt-1">
                {af
                  ? "Werk aan NTA-opleidingsverskafferregistrasie; nog nie geregistreer of geakkrediteer nie."
                  : "Working toward Namibia Training Authority provider registration; not yet registered or accredited."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Utility Colophon (retains Language Toggle) */}
      <div className="foot-legal">
        <div className="foot-legal-inner">
          <div className="foot-legal-left">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-0.5">
              <AppLink href={`${prefix}/legal/privacy`} className="foot-legal-link">
                {af ? "Privaatheid" : "Privacy"}
              </AppLink>
              <AppLink href={`${prefix}/legal/terms`} className="foot-legal-link">
                {af ? "Voorwaardes" : "Terms"}
              </AppLink>
              <AppLink href={`${prefix}/legal/cookies`} className="foot-legal-link">
                {af ? "Koekies" : "Cookies"}
              </AppLink>
              <AppLink
                href={`${prefix}/legal/refund-policy`}
                className="foot-legal-link"
              >
                {af ? "Terugbetalings" : "Refund policy"}
              </AppLink>
              <AppLink
                href={`${prefix}/legal/accessibility`}
                className="foot-legal-link"
              >
                {af ? "Toeganklikheid" : "Accessibility"}
              </AppLink>
              <button
                type="button"
                onClick={() => writeConsent(null)}
                className="foot-legal-link bg-transparent border-0 p-0 cursor-pointer text-left"
              >
                {af ? "Koekie-instellings" : "Cookie settings"}
              </button>
            </div>
            <span className="foot-credit">{OFFICE_CONTACT.legalIdentity}</span>
            <span className="foot-credit">© 2026 Oryx Polytechnic Institute.</span>
          </div>

          <div className="foot-legal-right">
            <button
              type="button"
              onClick={toggleTheme}
              className="foot-utility-btn"
            >
              <span className="hidden dark:inline-flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{af ? "Ligte tema" : "Light theme"}</span>
              </span>
              <span className="inline-flex dark:hidden items-center gap-1.5">
                <Moon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{af ? "Donker tema" : "Dark theme"}</span>
              </span>
            </button>

            <div
              className="foot-lang-group"
              role="group"
              aria-label={af ? "Taal" : "Language"}
            >
              <AppLink
                href={enHref}
                aria-current={locale === "en" ? "true" : undefined}
                className="foot-lang-item"
              >
                English
              </AppLink>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <AppLink
                href={afHref}
                aria-current={locale === "af" ? "true" : undefined}
                className="foot-lang-item"
              >
                Afrikaans
              </AppLink>
            </div>

            <a
              href="https://studio.tangison.com"
              target="_blank"
              rel="noopener noreferrer"
              className="foot-legal-link"
            >
              {af ? "Webwerf deur Tangison Studio" : "Site with Tangison Studio"}
            </a>

            <button
              type="button"
              onClick={handleBackToTop}
              className="foot-utility-btn"
            >
              <span>{af ? "Terug na bo" : "Back to top"}</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

