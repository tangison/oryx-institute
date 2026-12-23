"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT } from "../data/site";

export function NotFoundPage() {
  const { locale, fullPath } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const homeHref = af ? "/af" : "/";

  return (
    <div>
      <PageHead
        breadcrumbs={[
          { label: af ? "Tuis" : "Home", href: homeHref },
          { label: af ? "Nie gevind" : "Not found" },
        ]}
        title={
          af ? "Hierdie bladsy bestaan nie." : "This page was not found."
        }
        standfirst={
          af
            ? `Geen openbare bladsy is by ${fullPath} gepubliseer nie. Gebruik die skakels hieronder om terug te keer na die gepubliseerde roetes.`
            : `No public page is published at ${fullPath}. Use the links below to return to the published routes.`
        }
      />

      <section className="on-paper section pb-32 sm:pb-28">
        <div className="shell grid gap-8 max-w-3xl">
          <div className="grid gap-4 sm:grid-cols-2" data-reveal>
            <AppLink href={homeHref} className="panel-interactive p-6 flex items-center justify-between gap-4 min-h-[2.75rem]">
              <span className="font-serif text-lg text-[var(--ink)]">
                {af ? "Tuisblad" : "Home"}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/research`} className="panel-interactive p-6 flex items-center justify-between gap-4 min-h-[2.75rem]">
              <span className="font-serif text-lg text-[var(--ink)]">
                {af ? "Navorsing" : "Research"}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/practice`} className="panel-interactive p-6 flex items-center justify-between gap-4 min-h-[2.75rem]">
              <span className="font-serif text-lg text-[var(--ink)]">
                {af ? "Praktyk" : "Practice"}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/apply`} className="panel-interactive p-6 flex items-center justify-between gap-4 min-h-[2.75rem]">
              <span className="font-serif text-lg text-[var(--ink)]">
                {af ? "Doen navraag" : "Enquire"}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/status`} className="panel-interactive p-6 flex items-center justify-between gap-4 min-h-[2.75rem]">
              <span className="font-serif text-lg text-[var(--ink)]">
                {af ? "Institusionele status" : "Institutional status"}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/links`} className="panel-interactive p-6 flex items-center justify-between gap-4 min-h-[2.75rem]">
              <span className="font-serif text-lg text-[var(--ink)]">
                {af ? "Amptelike skakels" : "Official links"}
              </span>
              <ArrowRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="panel p-6 flex flex-wrap items-center justify-between gap-4">
            <span className="meta">
              {af ? "Benodig direkte hulp?" : "Need direct office help?"}
            </span>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href={`mailto:${OFFICE_CONTACT.email}`} className="link-type font-medium">
                {OFFICE_CONTACT.email}
              </a>
              <a href={OFFICE_CONTACT.phoneHref} className="link-type tnum font-medium">
                {OFFICE_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
