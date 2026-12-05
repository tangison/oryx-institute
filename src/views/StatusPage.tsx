"use client";

import { ExternalLink } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";

export function StatusPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <PageHead
        title={af ? "Institusionele status." : "Institutional status."}
        standfirst={
          af
            ? "Oryx werk aan opleidingsverskafferregistrasie. Hierdie blad stel die huidige regulatoriese posisie uiteen."
            : "Oryx is working toward training-provider registration. This page sets out its current regulatory position."
        }
      >
        <p className="meta mt-4">
          {af ? "Status op 13 November 2026" : "Status as at 13 November 2026"}
        </p>
      </PageHead>

      <section
        id="status-position"
        data-chapter={af ? "Huidige posisie" : "Current position"}
        className="on-paper section"
      >
        <div className="shell grid gap-8 md:grid-cols-2">
          <div className="panel p-8 grid gap-3">
            <h2 className="h-sub">
              {af ? "Huidige posisie" : "Current position"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Oryx werk aan registrasie by die Namibia Training Authority. Dit is nie by die NTA geregistreer nie en is nie deur die Namibia Qualifications Authority geakkrediteer nie."
                : "Oryx is working toward registration with the Namibia Training Authority. It is not registered with the NTA and it is not accredited by the Namibia Qualifications Authority."}
            </p>
          </div>
          <div className="panel p-8 grid gap-3">
            <h2 className="h-sub">{af ? "Huidige omvang" : "Current scope"}</h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Oryx bied nie geakkrediteerde kwalifikasies, NQF-krediete, geakkrediteerde programme of 'n openbare kampus aan nie. 'n Toekomstige kwalifikasie, inname, fooi of begindatum sal na formele bevestiging gepubliseer word."
                : "Oryx does not offer accredited qualifications, NQF credits, accredited programmes or a public campus. Any future qualification, intake, fee or start date will be published after formal confirmation."}
            </p>
          </div>
        </div>
      </section>

      <section
        id="status-route"
        data-chapter={af ? "Regulatoriese roete" : "Regulatory route"}
        className="on-paper-2 section"
      >
        <div className="shell">
          <h2 className="h-section mb-10" data-reveal>
            {af ? "Die regulatoriese roete" : "The regulatory route"}
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="panel p-8 grid gap-3">
              <h3 className="h-sub">
                {af ? "NTA-registrasie" : "NTA registration"}
              </h3>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Die huidige institusionele werk is op opleidingsverskafferregistrasie by die Namibia Training Authority gerig."
                  : "The current institutional work is directed toward training-provider registration with the Namibia Training Authority."}
              </p>
              <a
                href="https://www.nta.com.na/registration-tp/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type inline-flex items-center gap-2 text-sm font-medium mt-2"
              >
                <span>
                  {af
                    ? "Lees die NTA-registrasieroete"
                    : "Read the NTA registration route"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="panel p-8 grid gap-3">
              <h3 className="h-sub">
                {af ? "NQA-akkreditasie" : "NQA accreditation"}
              </h3>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Enige latere akkreditasiewerk word slegs met die goedgekeurde omvang daarvan gestel nadat dit formeel deur die toepaslike owerheid bevestig is."
                  : "Any later accreditation work will be stated with its approved scope only after formal confirmation by the relevant authority."}
              </p>
              <a
                href="https://namqa.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type inline-flex items-center gap-2 text-sm font-medium mt-2"
              >
                <span>
                  {af
                    ? "Lees NQA-akkreditasie-inligting"
                    : "View NQA accreditation information"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="meta mt-8" data-reveal>
            {af
              ? "Die owerhede wat hier genoem word, is reguleerders. Oryx stel hulle nie as vennote of onderskrywers voor nie."
              : "The authorities named here are regulators. Oryx does not present them as partners or endorsers."}
          </p>
        </div>
      </section>

      <section
        id="status-collaboration"
        data-chapter={af ? "Samewerking" : "Collaboration"}
        className="on-paper section"
      >
        <div className="shell grid gap-8">
          <div>
            <h2 className="h-section mb-6" data-reveal>
              {af ? "Tegniese samewerking" : "Technical collaboration"}
            </h2>
            <div className="panel p-8 max-w-2xl grid gap-3">
              <h3 className="h-sub">Tangison Technologies</h3>
              <p className="text-[var(--ink)] leading-relaxed">
                {af
                  ? "Tangison Technologies verskaf die instituut se identiteit-, tegnologie- en leerplatformdienste. Dit is 'n bekendgemaakte werksverhouding, nie 'n akkreditasie- of regulatoriese onderskrywing nie."
                  : "Tangison Technologies provides the institute's identity, technology and learning-platform services. This is a disclosed working relationship, not an accreditation or regulatory endorsement."}
              </p>
              <a
                href="https://tangison.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type inline-flex items-center gap-2 text-sm font-medium mt-2"
              >
                <span>
                  {af
                    ? "Besoek Tangison Technologies"
                    : "Visit Tangison Technologies"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2" data-reveal>
            <AppLink href={`${prefix}/register`} className="btn">
              {af ? "Lees die openbare register" : "Read the public register"}
            </AppLink>
            <AppLink href={`${prefix}/contact`} className="btn btn--outline">
              {af ? "Kontak Oryx" : "Contact Oryx"}
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
