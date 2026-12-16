"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import { JsonLd } from "../components/JsonLd";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { buildPersonSchema } from "../lib/schema";

export function TangiPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <JsonLd data={buildPersonSchema(locale)} />
      <PageHead
        title="Tangi Iigonda"
        standfirst={
          af
            ? "Stigter van Oryx Instituut; Stigter en Direkteur van Tangison Technologies."
            : "Founder of Oryx Institute; Founder and Director of Tangison Technologies."
        }
      />

      <section className="on-paper section">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center">
          <figure className="plate aspect-[4/5]">
            <SafeImage
              src="/images/founder/tangi-founder-editorial-crop.webp"
              alt={
                af
                  ? "Tangi Iigonda, stigter van Oryx Instituut"
                  : "Tangi Iigonda, founder of Oryx Institute"
              }
              className="w-full h-full object-cover object-top"
              loading="eager"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>

          <div className="grid gap-8" data-reveal>
            <div className="grid gap-4">
              <h2 className="h-section">
                {af ? "'n Praktiese beginpunt" : "A practical starting point"}
              </h2>
              <p className="measure text-[var(--ink)]">
                {af
                  ? "Tangi Iigonda het Oryx Instituut as 'n onderneming-eerste praktyk gestig. Die instituut bring navorsing, praktiese werk en bedryfs-ondernemings byeen wat idees in werklike omstandighede toets. Tangison Technologies identifiseer hom as sy Stigter en Direkteur; die openbare maatskappyrekord sê die maatskappy het as Gemsweb Digital begin en dat hy strategie, lewering en kliëntverhoudings vanuit Windhoek lei."
                  : "Tangi Iigonda founded Oryx Institute as a venture-first practice. The institute brings together research, practical work and operating ventures that test ideas in real conditions. Tangison Technologies identifies him as its Founder and Director; its public company record states the company began as Gemsweb Digital and that he leads strategy, delivery and client relationships from Windhoek."}
              </p>
              <div className="flex flex-wrap gap-6 pt-2 text-sm">
                <a
                  href="https://linkedin.com/in/tangi47"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-type inline-flex items-center gap-1.5 font-medium"
                >
                  <span>
                    {af ? "Skakel op LinkedIn" : "Connect on LinkedIn"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://tangison.com/company"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-type inline-flex items-center gap-1.5 font-medium"
                >
                  <span>
                    {af
                      ? "Lees Tangison se maatskappyrekord"
                      : "Read Tangison's company record"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid gap-3">
              <h3 className="h-sub">
                {af ? "Wat Oryx nou is" : "What Oryx is now"}
              </h3>
              <p className="measure text-[var(--ink)]">
                {af
                  ? "Oryx doen navorsing en praktykwerk en bedryf ondernemings. Dit is nie as 'n opleidingsverskaffer by die Namibia Training Authority geregistreer nie en bied nie geakkrediteerde programme, kwalifikasies, aansoeke of inskrywing aan nie. Toekomstige leeraktiwiteit en registrasie word afsonderlik beplan, nie belowe nie."
                  : "Oryx conducts research and practice work and operates ventures. It is not registered as a training provider with the Namibia Training Authority, and it does not offer accredited programmes, qualifications, applications or enrolment. Future learning activity and registration are planned separately, not promised."}
              </p>
            </div>

            <div className="panel p-7 grid gap-3">
              <blockquote className="pull-quote">
                {af
                  ? '"En wat julle ook al doen, doen dit van harte soos vir die Here en nie vir mense nie."'
                  : '"And whatsoever ye do, do it heartily, as to the Lord, and not unto men."'}
              </blockquote>
              <p className="meta">
                {af
                  ? "Kolossense 3:23, 1933/1953 Afrikaanse Vertaling, publieke domein"
                  : "Colossians 3:23, King James Version, public domain"}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <AppLink href={`${prefix}/`} className="btn--quiet">
                <span>{af ? "Sien Oryx se werk" : "See Oryx's work"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
              <AppLink href={`${prefix}/status`} className="btn--quiet">
                <span>
                  {af
                    ? "Lees institusionele status"
                    : "Read institutional status"}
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
