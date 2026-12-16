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
          <div className="mx-auto max-w-3xl text-center grid justify-items-center gap-6">
            <h1 className="portal-display text-[var(--on-dark)]">
              {af ? "Studenteportaal open binnekort." : "Student portal opening soon."}
            </h1>

            <p className="text-lg sm:text-xl text-[var(--on-dark-75)] leading-relaxed max-w-[44ch]">
              {af
                ? "Studierekords, kohortroosters en amptelike inskrywingsbriewe open sodra NTA-registrasie bevestig is."
                : "Study records, cohort schedules and official enrolment letters open once NTA registration is confirmed."}
            </p>

            <div className="pt-2">
              <AppLink href={`${prefix}/status`} className="btn btn--hero-primary">
                {af ? "Bekyk registrasiestatus" : "Check registration status"}
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
