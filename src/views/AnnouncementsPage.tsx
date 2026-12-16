"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { ANNOUNCEMENTS_DATA, OFFICE_CONTACT, type AnnouncementCategory } from "../data/site";

type CategoryFilter = "all" | AnnouncementCategory;

export function AnnouncementsPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = ANNOUNCEMENTS_DATA[locale];

  const visibleItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  const filterLabels: { id: CategoryFilter; label: string }[] = af
    ? [
        { id: "all", label: "Alles" },
        { id: "notice", label: "Institusionele kennisgewings" },
        { id: "speakers", label: "Sprekers en openbare praatjies" },
        { id: "practice", label: "Praktyknotas" },
      ]
    : [
        { id: "all", label: "All" },
        { id: "notice", label: "Institutional notices" },
        { id: "speakers", label: "Speakers and talks" },
        { id: "practice", label: "Practice notes" },
      ];

  const categoryBadge = (category: AnnouncementCategory) => {
    if (category === "notice") return af ? "Kennisgewing" : "Institutional notice";
    if (category === "speakers") return af ? "Sprekers en praatjies" : "Speakers and talks";
    return af ? "Praktyknota" : "Practice note";
  };

  const categoryColorClass = (category: AnnouncementCategory) => {
    if (category === "notice") return "text-[var(--maroon-ink)]";
    if (category === "speakers") return "text-[var(--cerulean)]";
    return "text-[var(--sage)]";
  };

  return (
    <div>
      <PageHead
        title={af ? "Aankondigings." : "Announcements."}
        standfirst={
          af
            ? "Bevestigde institusionele kennisgewings, openbare opdaterings, praktyknotas en toekomstige sprekerroosters soos dit bevestig word."
            : "Confirmed institutional notices, public updates, practice notes and future speaker schedules as each is confirmed."
        }
      />

      <section
        id="announcements-feed"
        data-chapter={af ? "Aankondigings" : "Notices"}
        className="on-paper section"
      >
        <div className="shell grid gap-10">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label={af ? "Filter aankondigings" : "Filter announcements"}
            onKeyDown={(e) => {
              const curIdx = filterLabels.findIndex((t) => t.id === filter);
              const count = filterLabels.length;
              let nextIdx: number | null = null;
              if (e.key === "ArrowRight") nextIdx = (curIdx + 1) % count;
              else if (e.key === "ArrowLeft") nextIdx = (curIdx - 1 + count) % count;
              else if (e.key === "Home") nextIdx = 0;
              else if (e.key === "End") nextIdx = count - 1;
              if (nextIdx !== null) {
                e.preventDefault();
                setFilter(filterLabels[nextIdx].id);
                tabRefs.current[nextIdx]?.focus();
              }
            }}
          >
            {filterLabels.map((tab, idx) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`ann-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-controls="ann-tabpanel"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={active ? "btn btn--sm" : "btn btn--outline btn--sm"}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id="ann-tabpanel"
            role="tabpanel"
            aria-labelledby={`ann-tab-${filter}`}
            className="grid gap-6"
            data-reveal
          >
            {visibleItems.map((item) => (
              <article key={item.id} className="news-row">
                <div className="grid gap-1 content-start">
                  <p className="ledger-date">{item.date}</p>
                  <p className={`meta ${categoryColorClass(item.category)}`}>
                    {categoryBadge(item.category)}
                  </p>
                </div>
                <div className="grid gap-3 min-w-0">
                  <h2 className="news-title text-[var(--ink)]">{item.title}</h2>
                  <p className="text-[var(--ink)] measure leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="pt-1">
                    {item.href.startsWith("mailto:") ? (
                      <a href={item.href} className="btn--quiet">
                        <span>{item.ctaLabel}</span>
                        <span className="arr" aria-hidden="true">
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </span>
                      </a>
                    ) : (
                      <AppLink href={item.href} className="btn--quiet">
                        <span>{item.ctaLabel}</span>
                        <span className="arr" aria-hidden="true">
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                        </span>
                      </AppLink>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers and Visiting Colloquia Notice (typographic band) */}
      <section
        id="announcements-speakers"
        data-chapter={af ? "Sprekers" : "Speakers and talks"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-start">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af
                ? "Sprekers en openbare gesprekke."
                : "Speakers and public talks."}
            </h2>
            <p className="measure text-[var(--ink)] leading-relaxed">
              {af
                ? "Oryx noem slegs sprekers, datums en lokale nadat 'n sessie skriftelik bevestig is. Terwyl die instituut aan NTA-registrasie werk, is geen openbare reeks oop vir registrasie nie."
                : "Oryx names speakers, dates and venues only after a session is confirmed in writing. While the institute works toward NTA registration, no public speaker series is open for ticketing yet."}
            </p>
            <p className="measure text-[var(--ink)] leading-relaxed">
              {af
                ? "Navorsers, eienaars en vaklui wat 'n werksessie of referaat in Namibië wil voorstel, kan aan die Oryx-kantoor skryf."
                : "Practitioners, researchers and industry owners who want to propose a seminar, public reading or session in Namibia may write to the Oryx office."}
            </p>
          </div>

          <div className="glass-panel p-8 grid gap-4 content-start" data-reveal>
            <h3 className="h-sub">
              {af ? "Stel 'n spreker of nota voor" : "Propose a talk or notice"}
            </h3>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Stuur die onderwerp, voorgestelde datumvenster en verwysingsbron na die openbare kantooradres."
                : "Send the proposed topic, timing window and background reference to the public office address."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${OFFICE_CONTACT.email}?subject=${encodeURIComponent(
                  af ? "Sprekervoorstel, Oryx Instituut" : "Speaker Proposal, Oryx Institute"
                )}`}
                className="btn btn--sm"
              >
                {af ? "Skryf aan die kantoor" : "Write to the office"}
              </a>
              <AppLink href={`${prefix}/blog`} className="btn btn--outline btn--sm">
                {af ? "Lees die blog" : "Read the blog"}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
