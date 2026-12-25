"use client";

import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { STORY_MEDIA } from "../lib/media";

export function PortalPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <section
      id="portal-coming-soon"
      data-chapter={af ? "Studenteportaal" : "Student portal"}
      className="portal-stage on-ink"
    >
      <div className="portal-stage-media" aria-hidden="true">
        <SafeImage
          src={STORY_MEDIA.oryxTwilight}
          alt=""
          className="w-full h-full object-cover object-[76%_46%] sm:object-[72%_44%]"
          loading="eager"
          priority
          sizes="100vw"
        />
        <div className="portal-stage-scrim" />
      </div>

      <div className="portal-stage-content">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center grid justify-items-center gap-3.5 sm:gap-5">
            <h1 className="portal-display text-[var(--on-dark)]">
              {af ? "Studenteportaal open binnekort." : "Student portal opening soon."}
            </h1>

            <p className="text-base sm:text-xl text-[var(--on-dark-75)] leading-relaxed max-w-[44ch]">
              {af
                ? "Studierekords, kohortroosters en amptelike inskrywingsbriewe open sodra NTA-registrasie bevestig is."
                : "Study records, cohort schedules and official enrolment letters open once NTA registration is confirmed."}
            </p>

            <div className="pt-1 sm:pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <AppLink href={`${prefix}/status`} className="btn btn--hero-primary">
                {af ? "Bekyk registrasiestatus" : "Check registration status"}
              </AppLink>
              <AppLink
                href={`${prefix}/contact`}
                className="inline-flex items-center justify-center min-h-[2.75rem] px-6 text-sm font-medium tracking-[0.012em] bg-white/12 backdrop-blur-sm text-[var(--on-dark)] hover:bg-white/20 transition-colors"
              >
                {af ? "Kontak die kantoor" : "Contact the office"}
              </AppLink>
            </div>

            <div className="mt-3 sm:mt-6 w-full max-w-4xl border-t border-white/15 pt-4 sm:pt-6 grid gap-3.5 sm:gap-5 sm:grid-cols-3 text-left">
              <div>
                <h2 className="font-serif text-lg text-[var(--on-dark)]">
                  {af ? "Studierekords" : "Study records"}
                </h2>
                <p className="mt-1.5 text-sm text-[var(--on-dark-75)] leading-relaxed">
                  {af
                    ? "Geverifieerde assesseringsrekords, bywoningslogs en kwalifikasievordering sodra formele inskrywing open."
                    : "Verified assessment logs, attendance records and qualification progress once formal enrolment opens."}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-lg text-[var(--on-dark)]">
                  {af ? "Kohortroosters" : "Cohort schedules"}
                </h2>
                <p className="mt-1.5 text-sm text-[var(--on-dark-75)] leading-relaxed">
                  {af
                    ? "Termynkalender, praktiese werkswinkeldatums en aanlyn sessies vir geregistreerde kandidate."
                    : "Term calendars, practical workshop dates and live session timetables for registered candidates."}
                </p>
              </div>
              <div>
                <h2 className="font-serif text-lg text-[var(--on-dark)]">
                  {af ? "Amptelike briewe" : "Official letters"}
                </h2>
                <p className="mt-1.5 text-sm text-[var(--on-dark-75)] leading-relaxed">
                  {af
                    ? "Bevestigingsbriewe, faktuurrekords en goedgekeurde dokumente met geen deposito's voor registrasie nie."
                    : "Enrolment confirmations, fee statements and verified documents with zero deposits accepted pre-registration."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
