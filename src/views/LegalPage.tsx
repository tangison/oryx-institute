"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import {
  ACCESSIBILITY_SECTIONS,
  COOKIE_SECTIONS,
  OFFICE_CONTACT,
  PRIVACY_SECTIONS,
  REFUND_SECTIONS,
  TERMS_SECTIONS,
} from "../data/site";
import { readConsent, subscribeConsent, writeConsent } from "../lib/consent";
import { ScrollTrigger } from "../lib/gsap";

export type LegalDocumentKind =
  | "privacy"
  | "terms"
  | "cookies"
  | "refund"
  | "accessibility";

export function LegalPage({ kind }: { kind: LegalDocumentKind }) {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const currentConsent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => null
  );

  const sectionsMap = {
    privacy: PRIVACY_SECTIONS[locale],
    terms: TERMS_SECTIONS[locale],
    cookies: COOKIE_SECTIONS[locale],
    refund: REFUND_SECTIONS[locale],
    accessibility: ACCESSIBILITY_SECTIONS[locale],
  };

  const sections = sectionsMap[kind];

  useEffect(() => {
    setOpenIndices([0]);
  }, [kind, locale]);

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [openIndices]);

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allExpanded = openIndices.length === sections.length;

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(sections.map((_, idx) => idx));
    }
  };

  const metaByKind: Record<
    LegalDocumentKind,
    { title: string; standfirst: string; glance: string; closing: string }
  > = {
    privacy: {
      title: af ? "Privaatheidsbeleid." : "Privacy policy.",
      standfirst: af
        ? "Hierdie bladsy verduidelik wat die webwerf ontvang wanneer jy kies om 'n opdrag of navraag te stuur."
        : "This page explains what personal data Oryx Polytechnic Institute receives, why it is processed and how long it stays.",
      glance: af
        ? "Die webwerf het geen rekeninge of advertensieprofiele nie. 'n Navraag bereik die kantoor eers wanneer jy dit stuur."
        : "No site accounts, databases or ad trackers collect personal fields automatically. Briefs reach the office only when you send them.",
      closing: af
        ? "'n Vraag oor privaatheid of skrapping van rekords verdien 'n direkte antwoord."
        : "Questions about data access, correction or deletion receive a direct reply from the office.",
    },
    terms: {
      title: af ? "Diensvoorwaardes." : "Terms of use.",
      standfirst: af
        ? "Hierdie voorwaardes verduidelik hoe die webwerf, kwotasies, opdragte en Namibiese reg werk."
        : "These terms explain usage rules, scoped NAD quotations, intellectual property rights and Namibian governing law.",
      glance: af
        ? "'n Navraag begin 'n gesprek. Alle fooie en omvang word vooraf skriftelik deur die kantoor bevestig."
        : "Enquiries start a scope conversation. Written engagement terms, NAD fees and deliverables are agreed before work starts.",
      closing: af
        ? "Hierdie voorwaardes word beheers deur die wette van die Republiek van Namibië."
        : "These terms are governed by the laws of the Republic of Namibia.",
    },
    cookies: {
      title: af ? "Koekiebeleid." : "Cookie policy.",
      standfirst: af
        ? "Hoe Oryx blaaierberging gebruik vir tema en toestemming sonder derdeparty-advertensiekoekies."
        : "How Oryx uses strictly essential browser storage for theme and preference without advertising trackers.",
      glance: af
        ? "Noodsaaklike berging ('oryx-theme', 'oryx-cookie-consent' en tydelike navraagkonsep) plus opsionele analitika slegs nadat jy aanvaar."
        : "Essential local storage ('oryx-theme', 'oryx-cookie-consent', and temporary enquiry drafts), plus optional analytics only after you accept.",
      closing: af
        ? "Jy kan jou keuse enige tyd hieronder of via die voetskrif herstel."
        : "You can update or reset your preference below or anytime from the site footer.",
    },
    refund: {
      title: af ? "Terugbetalings- en kansellasiebeleid." : "Refund and cancellation policy.",
      standfirst: af
        ? "Duidelike reëls vir verskuiwing, kansellasie, pro-rata navorsingsmylpale en terugbetalings binne 7 tot 14 werksdae."
        : "Clear windows for rescheduling, Owner's Desk cancellations, pro-rata Market R&D settlement and 7-to-14-day EFT refunds.",
      glance: af
        ? "Gratis verskuiwing of kansellasie vanaf 24 uur voor 'n Eienaarslessenaar-sessie. Geen klasgelde voor NTA-registrasie."
        : "Free rescheduling or full refund with at least 24 hours' notice for Owner's Desk sessions. Zero tuition deposits pre-NTA registration.",
      closing: af
        ? "Rig enige terugbetaling- of dispuutnavraag aan info@oryxinstitute.org."
        : "Send any billing question, cancellation or dispute notice to info@oryxinstitute.org.",
    },
    accessibility: {
      title: af ? "Toeganklikheidsverklaring." : "Accessibility statement.",
      standfirst: af
        ? "Ons verbintenis tot WCAG 2.2 Vlak AA oor alle Engelse en Afrikaanse bladsye, plus hoe om 'n probleem aan te meld."
        : "Our commitment to WCAG 2.2 Level AA across every English and Afrikaans route, plus how to report an accessibility barrier.",
      glance: af
        ? "Ons bou met semantiese HTML, sleutelbordnavigasie, kontras van minstens 4.5:1 en volledige ondersteuning vir verminderde beweging."
        : "Designed for keyboard navigation, screen-reader landmarks, AA colour contrast, 44px touch targets and prefers-reduced-motion.",
      closing: af
        ? "Meld enige hindernis aan by info@oryxinstitute.org of +264 83 676 4338; ons antwoord binne 2 werksdae."
        : "Report any barrier to info@oryxinstitute.org or +264 83 676 4338; the office responds within 2 working days.",
    },
  };

  const doc = metaByKind[kind];
  const homeHref = af ? "/af" : "/";

  const legalLinks: { kind: LegalDocumentKind; label: string; href: string }[] = [
    {
      kind: "privacy",
      label: af ? "Privaatheidsbeleid" : "Privacy policy",
      href: `${prefix}/legal/privacy`,
    },
    {
      kind: "terms",
      label: af ? "Diensvoorwaardes" : "Terms of use",
      href: `${prefix}/legal/terms`,
    },
    {
      kind: "cookies",
      label: af ? "Koekiebeleid" : "Cookie policy",
      href: `${prefix}/legal/cookies`,
    },
    {
      kind: "refund",
      label: af ? "Terugbetalingsbeleid" : "Refund & cancellation policy",
      href: `${prefix}/legal/refund-policy`,
    },
    {
      kind: "accessibility",
      label: af ? "Toeganklikheid" : "Accessibility statement",
      href: `${prefix}/legal/accessibility`,
    },
  ];

  return (
    <div>
      <PageHead
        breadcrumbs={[
          { label: af ? "Tuis" : "Home", href: homeHref },
          { label: doc.title.replace(/\.$/, "") },
        ]}
        title={doc.title}
        standfirst={doc.standfirst}
      >
        <p className="meta mt-4">
          {af
            ? "Verantwoordelike eenheid: Oryx-kantoor · Laas hersien: Desember 2026 · Volgende hersiening: Junie 2027"
            : "Responsible owner: Oryx Office · Last reviewed: December 2026 · Next review: June 2027"}
        </p>
      </PageHead>

      <section
        id={`legal-${kind}`}
        data-chapter={doc.title.replace(/\.$/, "")}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] items-start">
          <div className="grid gap-6">
            <div className="panel p-7 grid gap-3">
              <h2 className="h-sub">
                {af ? "In 'n oogopslag" : "In plain terms"}
              </h2>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {doc.glance}
              </p>

              {kind === "cookies" && (
                <div className="pt-2 grid gap-2 border-t border-[var(--rule)] mt-1">
                  <p className="meta">
                    {af ? "Huidige status:" : "Current choice:"}{" "}
                    <span className="text-[var(--ink)] font-medium">
                      {currentConsent === "accepted"
                        ? af
                          ? "Aanvaar"
                          : "Accepted"
                        : currentConsent === "declined"
                        ? af
                          ? "Geweier"
                          : "Declined"
                        : af
                        ? "Nog nie gestel nie"
                        : "Not set"}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => writeConsent(null)}
                    className="btn btn--outline btn--sm w-fit min-h-[2.75rem]"
                  >
                    {af ? "Verander koekievoorkeur" : "Reset cookie preference"}
                  </button>
                </div>
              )}

              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                className="btn--quiet pt-2"
              >
                <span>{OFFICE_CONTACT.email}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </a>
            </div>

            <nav
              aria-label={af ? "Regsbladsye" : "Legal notices"}
              className="panel p-6 grid gap-2.5"
            >
              <p className="meta mb-1">
                {af ? "Regsdokumente" : "Compliance documents"}
              </p>
              {legalLinks.map((item) => (
                <AppLink
                  key={item.kind}
                  href={item.href}
                  aria-current={item.kind === kind ? "page" : undefined}
                  className={`link-type text-sm inline-flex items-center min-h-[2.5rem] ${
                    item.kind === kind
                      ? "font-semibold text-[var(--maroon-ink)]"
                      : "text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4 pb-6">
              <p className="meta tnum">
                {sections.length} {af ? "afdelings" : "sections"}
              </p>
              <button
                type="button"
                className="btn btn--outline btn--sm min-h-[2.75rem]"
                onClick={toggleAll}
              >
                {allExpanded
                  ? af
                    ? "Vou alles toe"
                    : "Collapse all"
                  : af
                  ? "Vou alles oop"
                  : "Expand all"}
              </button>
            </div>

            <div className="faq-list">
              {sections.map((sec, idx) => {
                const isOpen = openIndices.includes(idx);
                const triggerId = `legal-trigger-${kind}-${idx}`;
                const panelId = `legal-panel-${kind}-${idx}`;
                return (
                  <div key={sec.title} className="faq-item">
                    <button
                      id={triggerId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(idx)}
                    >
                      <span>{sec.title}</span>
                      <span className="faq-sign" aria-hidden="true">
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="faq-a grid gap-4"
                      >
                        {sec.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="meta mt-8">{doc.closing}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
