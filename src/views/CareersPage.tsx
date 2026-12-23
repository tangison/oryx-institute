"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";

export function CareersPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <PageHead
        title={af ? "Loopbane by Oryx" : "Careers at Oryx"}
        standfirst={
          af
            ? "Geen vakatures is oop nie. Die vorige werwingsveldtog is gesluit. Oryx sal slegs hier 'n nuwe veldtog publiseer wanneer aansoeke oop is."
            : "No vacancies are open. The previous recruitment campaign is closed. Oryx will publish a new campaign here only when applications open."
        }
      />

      <section className="on-paper section">
        <div className="shell grid gap-8 md:grid-cols-2">
          <div className="panel p-8 grid gap-3">
            <h2 className="h-sub">
              {af ? "Werwing is gesluit" : "Recruitment is closed"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Oryx aanvaar nie aansoeke vir die vorige rolveldtog nie. Moet asseblief nie 'n CV of aansoek na die vakature-adres stuur nie."
                : "Oryx is not accepting applications for the previous role campaign. Please do not send a CV or application to the vacancies address at this time."}
            </p>
          </div>

          <div className="panel p-8 grid gap-3">
            <h2 className="h-sub">
              {af ? "Toekomstige geleenthede" : "Future opportunities"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Wanneer 'n rol oopmaak, sal hierdie bladsy die rol, aansoekroete en sluitingsdatum aandui. Tot dan moet dit nie as 'n oproep vir aansoeke gelees word nie."
                : "When a role opens, this page will state the role, application route and closing date. Until then, it should not be read as a call for applications."}
            </p>
          </div>
        </div>
        <div className="shell mt-8">
          <div className="panel p-6">
            <p className="text-sm text-[var(--ink)] leading-relaxed">
              {af
                ? "Kandidaat-privaatheid: Persoonlike besonderhede uit enige toekomstige of vorige aansoeke word slegs vir werwingsevaluasie gebruik en nie verkoop of gedeel nie. Lees ons "
                : "Candidate privacy: Any personal details shared for future or past recruitment are used solely for hiring assessment, never sold or shared for marketing. Read our "}
              <AppLink
                href={`${prefix}/legal/privacy`}
                className="link-type font-medium"
              >
                {af ? "privaatheidsbeleid" : "Privacy Policy"}
              </AppLink>{" "}
              {af
                ? "vir bewarings- en skrappingsregte."
                : "for retention and erasure details."}
            </p>
          </div>
        </div>
      </section>

      <section className="on-paper-2 section">
        <div className="shell grid gap-10 md:grid-cols-2">
          <div className="grid gap-3" data-reveal>
            <h2 className="h-sub">
              {af ? "Algemene navrae" : "General enquiries"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Vir 'n nie-werwingsnavraag, skryf aan die Oryx-kantoor. Die kantoor kan nie 'n aansoek aanvaar terwyl werwing gesluit is nie."
                : "For a non-recruitment enquiry, write to the Oryx office. The office cannot accept an application while recruitment is closed."}
            </p>
            <div className="pt-2">
              <AppLink href={`${prefix}/contact`} className="btn--quiet">
                <span>
                  {af ? "Kontak die Oryx-kantoor" : "Contact the Oryx office"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <div className="grid gap-3" data-reveal>
            <h2 className="h-sub">{af ? "Oor Oryx" : "About Oryx"}</h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Oryx Instituut is in sy voorbekendstellingsfase en werk aan registrasie by die Namibia Training Authority. Dit is nie geregistreer of geakkrediteer nie en bied nie geakkrediteerde kwalifikasies, NQF-krediete of 'n openbare kampus aan nie."
                : "Oryx Institute is in its prelaunch phase and is working toward Namibia Training Authority registration. It is not registered or accredited and does not offer accredited qualifications, NQF credits or a public campus."}
            </p>
            <div className="pt-2">
              <AppLink href={`${prefix}/status`} className="btn--quiet">
                <span>
                  {af
                    ? "Lees die institusionele status"
                    : "Read the institutional status"}
                </span>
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
