"use client";

import { useEffect } from "react";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT, REGISTER_ENTRIES } from "../data/site";
import { trackEvent } from "../lib/analytics";
import { STORY_MEDIA } from "../lib/media";

export function RegisterPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const entries = REGISTER_ENTRIES[locale];

  useEffect(() => {
    trackEvent("register_view", { locale });
  }, [locale]);

  return (
    <div>
      <PageHead
        title={af ? "Die register." : "The register."}
        standfirst={
          af
            ? "Gedateerde institusionele opdaterings. Elke inskrywing teken 'n bevestigde openbare feit aan."
            : "Dated institutional updates. Each entry records a confirmed public fact."
        }
      />

      <section
        id="register-ledger"
        data-chapter={af ? "Inskrywings" : "Entries"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start">
          <figure className="plate-fig">
            <SafeImage
              src={STORY_MEDIA.oryxArchiveFolio}
              alt={
                af
                  ? "Oop linnegebonde registerboekdeel met genommerde rekords en gedateerde openbare inskrywings"
                  : "Open linen-bound archival ledger volume recording dated institutional milestones on warm paper"
              }
              className="w-full"
              loading="eager"
            />
          </figure>

          <div className="ledger">
            {entries.map((entry) => (
              <div key={entry.date + entry.text} className="ledger-row">
                <p className="ledger-date">{entry.date}</p>
                <p className="text-[var(--ink)] measure">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="register-rules"
        data-chapter={af ? "Hoe om te lees" : "How entries work"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-8 md:grid-cols-3">
          <div className="panel p-7 grid gap-3">
            <h2 className="h-sub">
              {af ? "Hoe om hierdie register te lees" : "How to read this register"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Gebruik die register om 'n gepubliseerde institusionele feit na te gaan en wanneer dit aangeteken is. Institusionele Status bevat die huidige regulatoriese bekendmaking volledig."
                : "Use the register to check a published institutional fact and when it was recorded. Institutional Status carries the current regulatory disclosure in full."}
            </p>
          </div>
          <div className="panel p-7 grid gap-3">
            <h2 className="h-sub">
              {af ? "Hoe inskrywings hanteer word" : "How entries are handled"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "'n Inskrywing word eers gepubliseer nadat die feit bevestig is. Die register dateer gebeure wat plaasgevind het; dit kondig nie voornemens as gebeure aan nie. As tydsberekening of 'n plan verander, word die inskrywing op sy plek reggestel."
                : "An entry is published only after the fact is confirmed. The register dates events that have happened; it does not announce intentions as events. If timing or a plan changes, the entry is corrected in place."}
            </p>
          </div>
          <div className="panel p-7 grid gap-3">
            <h2 className="h-sub">
              {af ? "Waar die rye vandaan kom" : "Where the rows come from"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Elke rekord is gegrond op 'n regsrekord, liassering, skriftelike ooreenkoms of bevestigde publikasie. Waar 'n verhouding genoem word, word dit vir sy werklike omvang gestel."
                : "Each record is based on a legal record, filing, written agreement or confirmed publication. Where a relationship is named, it is stated for its actual scope."}
            </p>
          </div>
        </div>

        <div className="shell mt-12 flex flex-wrap gap-4 items-center justify-between" data-reveal>
          <p className="text-[var(--ink)] measure">
            {af
              ? "Vir 'n vraag oor 'n gelyste feit, skryf aan die Oryx-kantoor."
              : "For a question about a listed fact, write to the Oryx office."}
          </p>
          <div className="flex flex-wrap gap-4">
            <AppLink href={`${prefix}/status`} className="btn">
              {af ? "Lees Institusionele Status" : "Read Institutional Status"}
            </AppLink>
            <a
              href={`mailto:${OFFICE_CONTACT.email}`}
              onClick={() => trackEvent("mailto_click", { surface: "register", locale })}
              className="btn btn--outline"
            >
              {OFFICE_CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
