"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { JsonLd } from "../components/JsonLd";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { FAQ_ITEMS, OFFICE_CONTACT } from "../data/site";
import { ScrollTrigger } from "../lib/gsap";
import { buildFaqSchema } from "../lib/schema";

export function FaqPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const items = FAQ_ITEMS[locale];

  const [filterQuery, setFilterQuery] = useState("");
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const filteredItems = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return items
      .map((item, idx) => ({ item, idx }))
      .filter(
        ({ item }) =>
          !q ||
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
      );
  }, [items, filterQuery]);

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [openIndices, filterQuery]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allExpanded =
    filteredItems.length > 0 &&
    filteredItems.every(({ idx }) => openIndices.includes(idx));

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(filteredItems.map(({ idx }) => idx));
    }
  };

  return (
    <div>
      <JsonLd data={buildFaqSchema(items)} />
      <PageHead
        title={af ? "Vrae, beantwoord." : "Questions, answered."}
        standfirst={
          af
            ? "Antwoorde op die vrae wat mense die meeste na die Oryx-kantoor bring."
            : "Answers to the questions people most often bring to the Oryx office."
        }
      />

      <section
        id="faq-questions"
        data-chapter={af ? "Gereelde vrae" : "Questions"}
        className="on-paper section"
      >
        <div className="shell max-w-4xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
            <div className="flex-1 min-w-0">
              <label htmlFor="faq-filter" className="field-label">
                {af ? "Filter vrae" : "Filter questions"}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="faq-filter"
                  type="search"
                  className="field-input"
                  placeholder={af ? "Tik 'n sleutelwoord" : "Type a keyword"}
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                />
                {filterQuery.length > 0 && (
                  <button
                    type="button"
                    className="btn btn--outline btn--sm inline-flex items-center gap-1 shrink-0"
                    onClick={() => setFilterQuery("")}
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{af ? "Skoon" : "Clear"}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="meta tnum">
                {filteredItems.length} / {items.length}
              </span>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={toggleAll}
                disabled={filteredItems.length === 0}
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
          </div>

          {filteredItems.length === 0 ? (
            <p className="py-8 text-[var(--ink)] text-sm">
              {af
                ? `Geen vrae pas by "${filterQuery}" nie.`
                : `No questions matched "${filterQuery}".`}
            </p>
          ) : (
            <div className="faq-list">
              {filteredItems.map(({ item, idx }) => {
                const isOpen = openIndices.includes(idx);
                const triggerId = `faq-trigger-${idx}`;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={item.question} className="faq-item">
                    <button
                      id={triggerId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(idx)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-sign" aria-hidden="true">
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                      >
                        <p className="faq-a">{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-[var(--ink)]">
              {af
                ? "As jou vraag nie hier beantwoord is nie, skryf aan die kantoor."
                : "If your question isn't answered here, write to the office."}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={`mailto:${OFFICE_CONTACT.email}`} className="btn">
                {af ? "Skryf aan die kantoor" : "Write to the office"}
              </a>
              <AppLink
                href={`${prefix}/apply`}
                className="btn--quiet self-center"
              >
                <span>{af ? "Stel 'n navraag op" : "Draft an enquiry"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
