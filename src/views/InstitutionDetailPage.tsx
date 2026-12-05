"use client";

import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { INSTITUTIONS } from "../data/site";
import { NotFoundPage } from "./NotFoundPage";

export function InstitutionDetailPage({ slug }: { slug: string }) {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const item = INSTITUTIONS[locale].find((i) => i.slug === slug);

  if (!item) {
    return <NotFoundPage />;
  }

  const homeHref = af ? "/af" : "/";

  return (
    <div>
      <PageHead
        breadcrumbs={[
          { label: af ? "Tuis" : "Home", href: homeHref },
          { label: af ? "Instellings" : "Institutions", href: `${prefix}/institutions` },
          { label: item.code },
        ]}
        title={item.name}
        standfirst={item.summary}
      >
        <p className="meta mt-4">
          {af
            ? "Openbare verwysing, geen affiliasie nie"
            : "Public reference, no affiliation"}
        </p>
      </PageHead>

      <section className="on-paper section">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div className="grid gap-4 content-start">
            <h2 className="h-sub">
              {af
                ? "Wat die instelling openbaar aanbied"
                : "What the institution publicly presents"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">{item.summary}</p>
            <div className="panel p-6 grid gap-2 mt-2">
              <p className="meta">
                {af ? "Amptelike openbare bron" : "Official public source"}
              </p>
              <a
                href={item.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-type inline-flex items-center gap-2 font-medium"
              >
                <span>{item.officialLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <p className="meta break-all">{item.officialUrl}</p>
            </div>
          </div>

          <div className="panel p-8 grid gap-4 content-start">
            <h2 className="h-sub">
              {af ? "Hoe dit met Oryx verband hou" : "How this relates to Oryx"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Dit is 'n onafhanklike verwysingsbladsy, nie 'n vennootskapsbladsy nie. Oryx het geen verklaarde affiliasie, endossement, akkreditasieverhouding of toestemmingsreëling met hierdie instelling nie. Niks hier is 'n aansoekroete, programkatalogus, ranglys of vergelyking van gehalte nie."
                : "This is an independent reference page, not a partnership page. Oryx has no stated affiliation, endorsement, accreditation relationship or permission arrangement with this institution. Nothing here is an application route, programme catalogue, ranking or comparison of quality."}
            </p>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Oryx se werk is afsonderlik. Dit bestaan uit onderneming-eerste navorsing, praktyk en bedryfs-ondernemings. Ons is nie as 'n opleidingsverskaffer by die Namibia Training Authority geregistreer nie en bied nie geakkrediteerde programme, kwalifikasies, aansoeke of inskrywing aan nie."
                : "Oryx's work is distinct and covers venture-first research, practice and operating ventures. We are not registered as a training provider with the Namibia Training Authority, and we do not offer accredited programmes, qualifications, applications or enrolment."}
            </p>
            <div className="pt-2">
              <AppLink href={`${prefix}/status`} className="btn--quiet">
                <span>{af ? "Lees Oryx se status" : "Read Oryx's status"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="on-paper-2 section-sm">
        <div className="shell flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-[var(--ink)] text-sm max-w-xl">
            {af
              ? "Programme, toelating, akkreditasie, fooie, aanbieding en beskikbaarheid kan verander. Gebruik die amptelike instellingbron vir huidige inligting."
              : "Programmes, admissions, accreditation, fees, delivery and availability can change. Use the official institution source for current information."}
          </p>
          <div className="flex flex-wrap gap-4 shrink-0">
            <AppLink
              href={`${prefix}/institutions`}
              className="btn btn--outline"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{af ? "Alle instellings" : "All institutions"}</span>
            </AppLink>
            <a
              href={item.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <span>
                {af ? "Besoek amptelike bron" : "Visit official source"}
              </span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
