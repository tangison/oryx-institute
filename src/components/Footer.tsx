"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, ArrowUpRight, Moon, Sun } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import { FOOTER_GROUPS, OFFICE_CONTACT } from "../data/site";
import { writeConsent } from "../lib/consent";
import { toLocalePath } from "../lib/router";
import { SafeImage } from "./SafeImage";

const emptySubscribe = () => () => {};

export function Footer() {
  const { fullPath, locale } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const darkActive = hydrated && theme === "dark";
  const af = locale === "af";
  const homeHref = af ? "/af" : "/";
  const prefix = af ? "/af" : "";
  const footerGroups = FOOTER_GROUPS[locale];
  const enHref = toLocalePath(fullPath, "en");
  const afHref = toLocalePath(fullPath, "af");

  const handleBackToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="site-footer">
      <div className="shell foot-main">
        <div className="foot-grid">
          <div className="foot-brand">
            <AppLink
              href={homeHref}
              aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
              className="inline-block w-fit"
            >
              <SafeImage
                src="/brand/oryx-lockup-ivory.svg"
                alt="Oryx Polytechnic Institute logo"
                className="h-20 md:h-24 w-auto object-contain"
              />
            </AppLink>
            <p className="foot-place">
              {af
                ? "'n Politegniese instituut vir Namibië"
                : "A polytechnic for Namibia"}
            </p>
            <p className="text-sm text-[var(--ivory-70)] max-w-[28ch] leading-relaxed">
              {af
                ? "Namibiese besigheidsadvies, primêre marknavorsing en bedrywige ondernemings in Windhoek."
                : "Namibian business counsel, primary market research and live Windhoek ventures."}
            </p>
            <div className="grid gap-1.5 pt-2 text-sm">
              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                className="foot-contact-link"
              >
                {OFFICE_CONTACT.email}
              </a>
              <a
                href={OFFICE_CONTACT.phoneHref}
                aria-label={`Call Oryx Institute on ${OFFICE_CONTACT.phoneDisplay}`}
                className="foot-contact-link tnum"
              >
                {OFFICE_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="foot-columns">
            {footerGroups.map((group) => (
              <div key={group.title} className="foot-col">
                <h2 className="foot-col-title">{group.title}</h2>
                <ul className="foot-col-list">
                  {group.links.map((item) => (
                    <li key={`${group.title}-${item.label}`}>
                      {item.external ? (
                        <a
                          href={item.path}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="foot-col-link inline-flex items-center gap-1"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight
                            className="w-3 h-3 opacity-65 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <AppLink href={item.path} className="foot-col-link">
                          {item.label}
                        </AppLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom legal close row with quiet language & dark-theme switch */}
      <div className="foot-legal">
        <div className="shell foot-legal-inner">
          <div className="foot-legal-left">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <AppLink
                href={`${prefix}/legal/privacy`}
                className="foot-legal-link"
              >
                {af ? "Privaatheid" : "Privacy"}
              </AppLink>
              <AppLink
                href={`${prefix}/legal/terms`}
                className="foot-legal-link"
              >
                {af ? "Voorwaardes" : "Terms"}
              </AppLink>
              <AppLink
                href={`${prefix}/legal/cookies`}
                className="foot-legal-link"
              >
                {af ? "Koekies" : "Cookies"}
              </AppLink>
              <AppLink
                href={`${prefix}/legal/refund-policy`}
                className="foot-legal-link"
              >
                {af ? "Terugbetalings" : "Refund policy"}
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
              className="foot-pill-control"
            >
              <span className="hidden dark:inline-flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
                <span>{af ? "Wit stelsel" : "White system"}</span>
              </span>
              <span className="inline-flex dark:hidden items-center gap-1.5">
                <Moon className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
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
              className="foot-pill-control"
            >
              <span>{af ? "Terug na bo" : "Back to top"}</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
