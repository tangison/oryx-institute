"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT } from "../data/site";

export function BlogPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <PageHead
        title={af ? "Notas uit die praktyk." : "Notes from the practice."}
        standfirst={
          af
            ? "Gepubliseerde notas oor huidige werk, samewerking en ondernemings. Elke nota word gedateer wanneer dit gepubliseer word."
            : "Published notes on current work, collaborations and ventures. Each is dated when it is published."
        }
      />

      <section className="on-paper section">
        <div className="shell grid gap-10" data-reveal>
          <article className="news-row">
            <div>
              <p className="meta">5 November 2026</p>
            </div>
            <div className="grid gap-3">
              <h2 className="news-title">
                <AppLink href={`${prefix}/blog/corner-spa`}>
                  {af
                    ? "Corner Spa, Oryx se eerste bedrywige onderneming"
                    : "Corner Spa, Oryx's first operating venture"}
                </AppLink>
              </h2>
              <p className="text-[var(--ink)] measure leading-relaxed">
                {af
                  ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Sien die huidige dienslys en hoe om te bespreek."
                  : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. See the current service menu and how to book."}
              </p>
              <div className="pt-1">
                <AppLink
                  href={`${prefix}/blog/corner-spa`}
                  className="btn--quiet"
                >
                  <span>{af ? "Lees die nota" : "Read the note"}</span>
                  <span className="arr" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                </AppLink>
              </div>
            </div>
          </article>

          <p className="text-[var(--ink)] text-sm">
            {af
              ? "Vrae oor enigiets wat hier geskryf staan, gaan na "
              : "Questions about anything written here go to "}
            <a href={`mailto:${OFFICE_CONTACT.email}`} className="link-type">
              {OFFICE_CONTACT.email}
            </a>{" "}
            {af ? "of bel of WhatsApp " : "or call or WhatsApp "}
            <a href={OFFICE_CONTACT.phoneHref} className="link-type tnum">
              {OFFICE_CONTACT.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
