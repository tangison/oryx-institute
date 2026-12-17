"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Check, Moon, Sun } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { useTheme } from "../context/ThemeContext";
import {
  INSTITUTIONS,
  OFFICE_CONTACT,
  SOCIAL_CHANNELS,
} from "../data/site";
import { trackEvent } from "../lib/analytics";
import { writeConsent } from "../lib/consent";
import { STORY_MEDIA } from "../lib/media";
import { toLocalePath } from "../lib/router";
import { ROUTE_META } from "../lib/titles";
import { SafeImage } from "./SafeImage";

function SocialGlyph({ label }: { label: string }) {
  switch (label) {
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
        </svg>
      );
    case "X":
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
          <path d="M18.3 3h2.9l-6.4 7.3L22.3 21h-5.9l-4.6-6-5.3 6H3.6l6.8-7.8L3.3 3h6l4.2 5.5L18.3 3zm-1 16.2h1.6L8.4 4.7H6.7l10.6 14.5z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
          <path d="M6.5 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM4.8 10h3.3v9.5H4.8V10zm5.4 0h3.2v1.3h.1c.5-.9 1.6-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v4.8h-3.3v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3.3V10h-.7z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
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
  const prefix = af ? "/af" : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "sent";
    text: string;
  } | null>(null);

  const isKnownRoute =
    Boolean(ROUTE_META[basePath]) ||
    INSTITUTIONS.en.some((inst) => `/institutions/${inst.slug}` === basePath);
  const safeBasePath = isKnownRoute ? fullPath : "/";
  const enHref = toLocalePath(safeBasePath, "en");
  const afHref = toLocalePath(safeBasePath, "af");

  const columns = af
    ? [
        {
          title: "Navigasie",
          links: [
            { label: "Navorsing", path: "/af/research" },
            { label: "Praktyk", path: "/af/practice" },
            { label: "Ondernemings", path: "/af/ventures" },
            { label: "Aankondigings", path: "/af/announcements" },
            { label: "Studenteportaal", path: "/af/portal" },
            { label: "Blog", path: "/af/blog" },
          ],
        },
        {
          title: "Instituut & Ondersteuning",
          links: [
            { label: "Oor ons", path: "/af/about" },
            { label: "Die Register", path: "/af/register" },
            { label: "Status", path: "/af/status" },
            { label: "Kontak ons", path: "/af/contact" },
            { label: "Gereelde vrae", path: "/af/faq" },
            { label: "Loopbane", path: "/af/careers" },
          ],
        },
        {
          title: "Regsinligting",
          links: [
            { label: "Voorwaardes", path: "/af/legal/terms" },
            { label: "Privaatheidsbeleid", path: "/af/legal/privacy" },
            { label: "Koekiebeleid", path: "/af/legal/cookies" },
            { label: "Terugbetalingsbeleid", path: "/af/legal/refund-policy" },
            { label: "Toeganklikheid", path: "/af/legal/accessibility" },
            { label: "Handelsmerkregister", path: "/af/brand" },
          ],
        },
      ]
    : [
        {
          title: "Navigation",
          links: [
            { label: "Research", path: "/research" },
            { label: "Practice", path: "/practice" },
            { label: "Ventures", path: "/ventures" },
            { label: "Announcements", path: "/announcements" },
            { label: "Student Portal", path: "/portal" },
            { label: "Blog", path: "/blog" },
          ],
        },
        {
          title: "Institute & Support",
          links: [
            { label: "About", path: "/about" },
            { label: "The Register", path: "/register" },
            { label: "Status", path: "/status" },
            { label: "Contact Us", path: "/contact" },
            { label: "FAQs", path: "/faq" },
            { label: "Careers", path: "/careers" },
          ],
        },
        {
          title: "Legal Information",
          links: [
            { label: "Terms & Conditions", path: "/legal/terms" },
            { label: "Privacy Policy", path: "/legal/privacy" },
            { label: "Cookie Policy", path: "/legal/cookies" },
            { label: "Refund Policy", path: "/legal/refund-policy" },
            { label: "Accessibility", path: "/legal/accessibility" },
            { label: "Brand Register", path: "/brand" },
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

  const handleDispatchSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatusMessage({
        type: "error",
        text: af
          ? "Voer asseblief 'n geldige e-posadres in."
          : "Please enter a valid email address.",
      });
      return;
    }

    if (!agreed) {
      setStatusMessage({
        type: "error",
        text: af
          ? "Aanvaar asseblief die privaatheidsbeleid om voort te gaan."
          : "Please confirm you accept the Privacy Policy.",
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);
    trackEvent("footer_dispatch_signup", { locale });

    try {
      const res = await fetch("/api/dispatch", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          agreed: true,
          locale,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        setStatusMessage({
          type: "error",
          text:
            json.error ||
            (af
              ? "Kon nie tans inteken nie. Probeer weer of e-pos info@oryxinstitute.org."
              : "Unable to subscribe right now. Please try again or email info@oryxinstitute.org."),
        });
        return;
      }

      setName("");
      setEmail("");
      setAgreed(false);
      setStatusMessage({
        type: "sent",
        text: af
          ? `Bevestiging gestuur (${json.referenceId ?? "ok"}). Gaan jou e-pos na.`
          : `Subscribed (${json.referenceId ?? "confirmed"}). A confirmation email has been sent.`,
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: af
          ? "Netwerkfout tydens stuur. Probeer weer of e-pos info@oryxinstitute.org."
          : "Network error while subscribing. Please try again or email info@oryxinstitute.org.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="site-footer" aria-label={af ? "Voetskrif" : "Site footer"}>
      {/* Full-Bleed Namib Dune Backdrop blending into page canvas */}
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

      {/* Centered Translucent Frosted-Glass Footer Card over Dunes */}
      <div className="foot-card-shell">
        <div className="foot-glass-card">
          <div className="foot-top-grid">
            {/* Left Zone: Brand Lockup, Tagline & Newsletter / Dispatch Form */}
            <div className="foot-brand-col">
              <AppLink
                href={homeHref}
                aria-label={af ? "Oryx Instituut, tuis" : "Oryx Institute, home"}
                className="inline-flex items-center w-fit min-h-[2.75rem]"
              >
                <SafeImage
                  src="/brand/oryx-lockup-ivory.svg"
                  alt="Oryx Polytechnic Institute logo"
                  className="h-11 sm:h-12 w-auto object-contain"
                />
              </AppLink>

              <p className="foot-tagline">
                {af
                  ? "Namibiese besigheidsadvies, marknavorsing en praktyk in Windhoek."
                  : "Applied Namibian business counsel, field research and practice in Windhoek."}
              </p>

              <p className="foot-oryx-meta">
                <span className="whitespace-nowrap">CC/2026/12517</span>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${OFFICE_CONTACT.email}`} className="whitespace-nowrap">
                  {OFFICE_CONTACT.email}
                </a>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <a href={OFFICE_CONTACT.phoneHref} className="whitespace-nowrap">
                  {OFFICE_CONTACT.phoneDisplay}
                </a>
              </p>

              <div className="foot-dispatch-block">
                <h2 className="foot-dispatch-title">
                  {af ? "Instituut-briewe" : "Institute Dispatch"}
                </h2>
                <p className="foot-dispatch-sub">
                  {af
                    ? "Ontvang gepubliseerde navorsingsnotas en register-aankondigings."
                    : "Sign up for research notes and public register updates."}
                </p>

                <form
                  className="foot-form"
                  onSubmit={handleDispatchSubmit}
                  noValidate
                >
                  <div className="foot-form-row">
                    <label htmlFor="foot-dispatch-name" className="sr-only">
                      {af ? "Naam" : "Name"}
                    </label>
                    <input
                      id="foot-dispatch-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={af ? "Naam" : "Name"}
                      className="foot-input"
                    />
                    <label htmlFor="foot-dispatch-email" className="sr-only">
                      {af ? "E-pos" : "Email"}
                    </label>
                    <input
                      id="foot-dispatch-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={af ? "E-pos" : "Email"}
                      className="foot-input"
                    />
                  </div>

                  <label className="foot-consent-label">
                    <span className="foot-checkbox-wrap">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="foot-checkbox"
                      />
                      <span className="foot-checkbox-box" aria-hidden="true">
                        {agreed && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>
                    </span>
                    <span className="foot-consent-text">
                      {af
                        ? "Ek stem in om Oryx Instituut-kennisgewings te ontvang en aanvaar die "
                        : "I agree to receive Oryx Institute dispatches and accept the "}
                      <AppLink
                        href={`${prefix}/legal/privacy`}
                        className="foot-consent-link"
                      >
                        {af ? "Privaatheidsbeleid" : "Privacy Policy"}
                      </AppLink>
                      .
                    </span>
                  </label>

                  <div>
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-busy={submitting}
                      className="foot-submit-btn"
                    >
                      {submitting
                        ? af
                          ? "Stuur..."
                          : "Sending..."
                        : af
                        ? "Teken in"
                        : "Subscribe"}
                    </button>
                  </div>

                  {statusMessage && (
                    <p
                      role="status"
                      className={
                        statusMessage.type === "error"
                          ? "foot-form-msg foot-form-msg--err"
                          : "foot-form-msg foot-form-msg--ok"
                      }
                    >
                      {statusMessage.text}
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Right Zone: 3 Clean Open Columns Matching Visit Namibia */}
            <nav
              aria-label={af ? "Voetskrifnavigasie" : "Footer"}
              className="foot-cols-grid"
            >
              {columns.map((col) => (
                <div key={col.title} className="foot-nav-col">
                  <h2 className="foot-nav-col-title">{col.title}</h2>
                  <ul className="foot-nav-col-list">
                    {col.links.map((item) => (
                      <li key={item.path}>
                        <AppLink href={item.path} className="foot-nav-link">
                          {item.label}
                        </AppLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* Bottom Hairline Divider Bar */}
          <div className="foot-bottom-bar">
            <div className="foot-bottom-meta">
              <span className="foot-bottom-copy">
                © 2026 Oryx Polytechnic Institute · Windhoek, Namibia
              </span>
              <span className="foot-bottom-note">
                {af
                  ? "Werk aan NTA-opleidingsverskafferregistrasie; nie geregistreer nie."
                  : "Working toward NTA training-provider registration; not yet registered."}
              </span>
            </div>

            <div className="foot-bottom-actions">
              <div className="foot-bottom-controls">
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
      </div>
    </footer>
  );
}
