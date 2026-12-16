"use client";

import { ArrowUpRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT, SOCIAL_CHANNELS } from "../data/site";
import { trackEvent } from "../lib/analytics";

export function ContactPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <PageHead
        title={af ? "Kontak Oryx." : "Contact Oryx."}
        standfirst={
          af
            ? "Bel, WhatsApp of skryf aan die Oryx-kantoor."
            : "Call, WhatsApp or write to the Oryx office."
        }
      />

      <section
        id="contact-office"
        data-chapter={af ? "Praat met Oryx" : "Speak to Oryx"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div className="grid gap-6 content-start">
            <h2 className="h-section">
              {af ? "Praat met Oryx" : "Speak to Oryx"}
            </h2>
            <div className="grid gap-3" data-reveal>
              <a
                href={OFFICE_CONTACT.phoneHref}
                className="panel-interactive p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="meta mb-1">{af ? "Telefoon" : "Phone"}</p>
                  <p className="font-serif text-xl tnum text-[var(--ink)]">
                    {OFFICE_CONTACT.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={OFFICE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { surface: "contact", locale })}
                className="panel-interactive p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="meta mb-1">WhatsApp</p>
                  <p className="font-serif text-xl tnum text-[var(--ink)]">
                    {OFFICE_CONTACT.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                onClick={() => trackEvent("mailto_click", { surface: "contact", locale })}
                className="panel-interactive p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="meta mb-1">{af ? "E-pos" : "Email"}</p>
                  <p className="font-serif text-xl text-[var(--ink)]">{OFFICE_CONTACT.email}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-6 content-start">
            <div className="grid gap-4">
              <h2 className="h-section">
                {af ? "Openbare besonderhede" : "Public particulars"}
              </h2>
              <div className="panel p-6 grid gap-2">
                <p className="meta">{af ? "Webwerf" : "Website"}</p>
                <p className="font-serif text-lg text-[var(--ink)]">oryxinstitute.org</p>
              </div>
              <div className="panel p-6 grid gap-2">
                <p className="meta">{af ? "Kantoorure en antwoordtyd" : "Office hours & response SLA"}</p>
                <p className="text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Maandag tot Vrydag, 08:00–17:00 CAT; die kantoor antwoord binne 2 werksdae."
                    : "Mon–Fri 08:00–17:00 CAT; replies within 2 working days."}
                </p>
              </div>
              <div className="panel p-6 grid gap-2">
                <p className="meta">Status</p>
                <p className="text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Voorbekendstelling. Oryx werk aan NTA-opleidingsverskafferregistrasie en is nie geregistreer of geakkrediteer nie. Geen fisiese adres of openbare besoekinligting word gepubliseer nie."
                    : "Prelaunch. Oryx is working toward NTA training-provider registration and is not registered or accredited. No physical address or public visiting instructions are published."}
                </p>
              </div>
            </div>

            <div className="panel p-7 grid gap-3">
              <h3 className="h-sub">
                {af ? "Amptelike Oryx-skakels." : "Official Oryx links."}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Die Skakelhub versamel Oryx-navrae en skakels na huidige werk. Dit lys ook navorsing en ondernemings, sowel as amptelike sosiale kanale."
                  : "The Link Hub collects Oryx enquiries and links to current work. It also lists research and ventures. Official social channels appear there too."}
              </p>
              <div className="pt-2">
                <AppLink href={`${prefix}/links`} className="btn">
                  {af ? "Open die Skakelhub" : "Open the Link Hub"}
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact-social"
        data-chapter={af ? "Sosiale kanale" : "Social channels"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-8">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Amptelike sosiale kanale" : "Official social channels"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Gebruik die openbare kantoorkanale hierbo vir huidige werk, vennootskappe of mediavrae. Gebruik dit ook vir ander algemene navrae. Afsonderlike openbare posbusse en openingstye is nie gepubliseer nie."
                : "Use the public office channels above for current work, partnerships or press questions. Use them for other general enquiries too. Separate public inboxes and opening hours have not been published."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {SOCIAL_CHANNELS.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-interactive p-5 flex items-center justify-between"
              >
                <span className="font-serif text-lg text-[var(--ink)]">{ch.label}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--maroon-ink)]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
