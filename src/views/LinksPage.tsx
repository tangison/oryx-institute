"use client";

import { ArrowUpRight } from "lucide-react";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT, SOCIAL_CHANNELS } from "../data/site";

export function LinksPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      {/* Dark top band */}
      <section className="on-ink pt-32 pb-16">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,14rem)] items-center">
          <div className="grid gap-5">
            <SafeImage
              src="/brand/oryx-lockup-ivory.svg"
              alt="Oryx Institute"
              className="h-10 w-auto object-contain object-left"
              loading="eager"
            />
            <h1 className="h-display text-[var(--on-dark)]">
              {af
                ? "Die nuttige roetes. Alles op een plek."
                : "The useful routes. All in one place."}
            </h1>
            <p className="body-lg links-standfirst measure">
              {af
                ? "Amptelike kontakbesonderhede, werk, leeswerk en sosiale kanale op een plek."
                : "Official contact details, work, reading and social channels in one place."}
            </p>
          </div>

          <div className="bg-[var(--specimen-paper)] p-5 grid gap-3 justify-items-center max-w-[14rem] rounded-[var(--radius-sm)]">
            <SafeImage
              src="/images/links/oryx-links-qr.svg"
              alt="Scan for every official Oryx link"
              className="w-36 h-36 object-contain"
              loading="eager"
            />
            <p className="text-sm font-medium leading-snug text-center text-[#181713]">
              {af
                ? "Skandeer vir elke amptelike Oryx-skakel"
                : "Scan for every official Oryx link"}
            </p>
          </div>
        </div>
      </section>

      <section className="on-paper section">
        <div className="shell grid gap-12 max-w-4xl">
          {/* Start here */}
          <div
            id="links-start"
            data-chapter={af ? "Begin hier" : "Start here"}
            className="grid gap-4"
          >
            <h2 className="h-sub">{af ? "Begin hier" : "Start here"}</h2>
            <div className="grid gap-3" data-reveal>
              <a
                href={OFFICE_CONTACT.phoneHref}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">{af ? "Bel" : "Call"}</p>
                  <p className="meta tnum">
                    {OFFICE_CONTACT.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={OFFICE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">WhatsApp</p>
                  <p className="meta tnum">
                    {OFFICE_CONTACT.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">{af ? "E-pos" : "Email"}</p>
                  <p className="meta">{OFFICE_CONTACT.email}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={OFFICE_CONTACT.googleReviewHref}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Laat 'n Google-resensie" : "Leave a Google review"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Geverifieerde Google Business Profile-resensievorm"
                      : "Verified Google Business Profile review form"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Enquire or apply */}
          <div
            id="links-enquire"
            data-chapter={af ? "Doen navraag" : "Enquire"}
            className="grid gap-4"
          >
            <h2 className="h-sub">
              {af ? "Doen navraag of aansoek" : "Enquire or apply"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2" data-reveal>
              <AppLink
                href={`${prefix}/careers`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Loopbane" : "Careers"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Werwingopdaterings; geen vakatures is oop nie"
                      : "Recruitment updates; no vacancies are open"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>

              <AppLink
                href={`${prefix}/apply`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Doen navraag" : "Enquire"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Skryf aan die Oryx-kantoor"
                      : "Write to the Oryx office"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          {/* Read the work and see the institute */}
          <div
            id="links-work"
            data-chapter={af ? "Die instituut" : "Read the work"}
            className="grid gap-4"
          >
            <h2 className="h-sub">
              {af
                ? "Lees die werk en sien die instituut"
                : "Read the work and see the institute"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2" data-reveal>
              <AppLink
                href={`${prefix}/research`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Navorsing" : "Research"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Gepubliseerde werk oor Namibië se werkswerklikhede"
                      : "Published work on Namibia's working realities"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>

              <AppLink
                href={`${prefix}/practice`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Praktyk" : "Practice"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Besigheidsadvies en marknavorsing"
                      : "Business counselling and market research"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>

              <AppLink
                href={`${prefix}/ventures`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Ondernemings" : "Ventures"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Klein maatskappye, werklike kliënte"
                      : "Small companies, real customers"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>

              <AppLink
                href={`${prefix}/corner-spa`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">Corner Spa</p>
                  <p className="meta">
                    {af
                      ? "Die eerste bedrywige onderneming"
                      : "The first operating venture"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>

              <AppLink
                href={`${prefix}/register`}
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af ? "Die Register" : "The Register"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Gedateerde openbare institusionele opdaterings"
                      : "Dated public institutional updates"}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </AppLink>

              <a
                href="https://namibiatourism.com.na/industry/operator-directory/untag-guest-house/"
                target="_blank"
                rel="noopener noreferrer"
                className="panel-interactive p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-serif text-lg text-[var(--ink)]">
                    {af
                      ? "Untag Guest House-gidsrekord"
                      : "Untag Guest House directory record"}
                  </p>
                  <p className="meta">
                    {af
                      ? "Omatando-dorpie, Okatana-Onamutyi-pad, Oshana. Beplande toekomstige terrein; nog nie oop nie."
                      : "Omatando Village, Okatana-Onamutyi Road, Oshana. Planned future site; not open."}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Social channels */}
          <div
            id="links-social"
            data-chapter={af ? "Volg Oryx" : "Follow Oryx"}
            className="grid gap-4"
          >
            <h2 className="h-sub">
              {af ? "Volg Oryx" : "Follow Oryx"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4" data-reveal>
              {SOCIAL_CHANNELS.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-interactive p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="font-serif text-[var(--ink)]">{ch.label}</p>
                    <p className="meta">
                      {af ? "Amptelike kanaal" : "Official Oryx channel"}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
