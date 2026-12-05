"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { useRouter } from "../context/RouterContext";
import {
  OFFICE_CONTACT,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
} from "../data/site";
import { ScrollTrigger } from "../lib/gsap";

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { locale } = useRouter();
  const af = locale === "af";
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const sections =
    kind === "privacy" ? PRIVACY_SECTIONS[locale] : TERMS_SECTIONS[locale];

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

  const title =
    kind === "privacy"
      ? af
        ? "Privaatheidsbeleid."
        : "Privacy policy."
      : af
      ? "Diensvoorwaardes."
      : "Terms of use.";

  const standfirst =
    kind === "privacy"
      ? af
        ? "Hierdie bladsy verduidelik wat die webwerf ontvang wanneer jy kies om 'n e-pos te stuur."
        : "This page explains what the site receives when you choose to send an email."
      : af
      ? "Hierdie voorwaardes verduidelik hoe hierdie webwerf en die navraagroete werk."
      : "These terms explain how this website and its enquiry route work.";

  const glanceText =
    kind === "privacy"
      ? af
        ? "Die webwerf het geen rekeninge, betalings of advertensieprofiel nie. 'n Navraag bereik die kantoor eers wanneer jy die e-pos stuur."
        : "The site has no accounts, payments or advertising profile. An enquiry reaches the office only when you send the email."
      : af
      ? "'n Navraag begin 'n gesprek. Die kantoor bevestig enige omvang skriftelik."
      : "An enquiry opens a conversation. The office confirms any scope in writing.";

  const homeHref = af ? "/af" : "/";

  return (
    <div>
      <PageHead
        breadcrumbs={[
          { label: af ? "Tuis" : "Home", href: homeHref },
          { label: title.replace(/\.$/, "") },
        ]}
        title={title}
        standfirst={standfirst}
      />

      <section
        id={`legal-${kind}`}
        data-chapter={title.replace(/\.$/, "")}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] items-start">
          <div className="panel p-7 grid gap-3">
            <h2 className="h-sub">
              {af ? "In 'n oogopslag" : "In plain terms"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">{glanceText}</p>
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

          <div>
            <div className="flex items-center justify-between gap-4 pb-6">
              <p className="meta tnum">
                {sections.length} {af ? "afdelings" : "sections"}
              </p>
              <button
                type="button"
                className="btn btn--outline btn--sm"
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

            <p className="meta mt-8">
              {kind === "privacy"
                ? af
                  ? "'n Vraag oor privaatheid verdien 'n direkte antwoord."
                  : "A question about privacy deserves a direct answer."
                : af
                ? "As die werk saak maak, vra die kantoor en hou die antwoord skriftelik."
                : "If the work matters, ask the office and keep the answer in writing."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
