"use client";

import { ExternalLink } from "lucide-react";
import { useRouter } from "../context/RouterContext";

interface PartnerItem {
  id: string;
  name: string;
  href: string;
  lightLogo: string;
  darkLogo: string;
  logoAlt: string;
  width: number;
  height: number;
  logoClass: string;
  role: { en: string; af: string };
  detail: { en: string; af: string };
  linkLabel: { en: string; af: string };
  extraLink?: {
    href: string;
    label: { en: string; af: string };
  };
}

const PARTNERS: PartnerItem[] = [
  {
    id: "mendozer",
    name: "Mendozer Investments",
    href: "https://mendozer.com",
    lightLogo: "/images/partners/mendozer-light.svg",
    darkLogo: "/images/partners/mendozer-dark.svg",
    logoAlt: "Mendozer Investments official logo",
    width: 1024,
    height: 401,
    logoClass: "h-10 sm:h-11 w-auto object-contain",
    role: {
      en: "Operating venture partner",
      af: "Bedryfsonderneming-vennoot",
    },
    detail: {
      en: "Co-operates Corner Spa in Windhoek with Oryx Institute and runs the booking platform at spa.mendozer.com for daily wellness services under real buyer demand.",
      af: "Bedryf Corner Spa in Windhoek saam met Oryx Instituut en ondersteun die besprekingsplatform by spa.mendozer.com vir daaglikse welstandsdienste onder werklike vraag.",
    },
    linkLabel: {
      en: "Visit mendozer.com",
      af: "Besoek mendozer.com",
    },
  },
  {
    id: "tangison",
    name: "Tangison Technologies",
    href: "https://tangison.com",
    lightLogo: "/images/partners/tangison-light.svg",
    darkLogo: "/images/partners/tangison-dark.svg",
    logoAlt: "Tangison Technologies official logo",
    width: 2168,
    height: 642,
    logoClass: "h-7 sm:h-8 w-auto object-contain",
    role: {
      en: "Technology, identity & learning-platform partner",
      af: "Tegnologie-, identiteit- en leerplatformvennoot",
    },
    detail: {
      en: "Engineers Oryx Institute's digital platforms, applied technology infrastructure and joint-venture studio systems with Tangison Studio (transitioning to Times Studio).",
      af: "Bou Oryx Instituut se digitale platforms, tegnologie-infrastruktuur en ateljeestelsels saam met Tangison Studio (wat na Times Studio oorgaan).",
    },
    linkLabel: {
      en: "Visit tangison.com",
      af: "Besoek tangison.com",
    },
    extraLink: {
      href: "https://studio.tangison.com",
      label: {
        en: "Studio partnership (studio.tangison.com)",
        af: "Ateljee-vennootskap (studio.tangison.com)",
      },
    },
  },
];

export function PartnerStrip({ compact = false }: { compact?: boolean }) {
  const { locale } = useRouter();
  const af = locale === "af";

  return (
    <div className={compact ? "grid gap-6" : "grid gap-10"}>
      <div className="max-w-3xl grid gap-3" data-reveal>
        <h2 className="h-section">
          {af ? "Bedryfs- en tegnologievennote." : "Operating and technology partners."}
        </h2>
        <p className="text-[var(--ink)] measure leading-relaxed">
          {af
            ? "Oryx noem slegs aktiewe werksverhoudings wat in die openbaar funksioneer. Hierdie vennootskappe ondersteun ondernemingsbedrywighede en digitale stelsels en is nie regulatoriese of NTA-akkreditasie-onderskrywings nie."
            : "Oryx discloses active working partnerships where work operates publicly. These relationships support operating ventures and engineering systems and are not regulatory or NTA endorsements."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2" data-reveal>
        {PARTNERS.map((partner) => (
          <article
            key={partner.id}
            className="glass-panel p-7 md:p-8 flex flex-col justify-between gap-6"
          >
            <div className="grid gap-5">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] pb-5">
                <a
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                  className="inline-flex items-center min-h-[2.75rem]"
                >
                  <img
                    src={partner.lightLogo}
                    alt={partner.logoAlt}
                    width={partner.width}
                    height={partner.height}
                    loading="eager"
                    decoding="async"
                    className={`${partner.logoClass} dark:hidden`}
                  />
                  <img
                    src={partner.darkLogo}
                    alt={partner.logoAlt}
                    width={partner.width}
                    height={partner.height}
                    loading="eager"
                    decoding="async"
                    className={`hidden dark:block ${partner.logoClass}`}
                  />
                </a>
                <span className="meta text-right">{partner.role[locale]}</span>
              </div>

              <div className="grid gap-2">
                <h3 className="h-sub">{partner.name}</h3>
                <p className="text-[var(--ink)] text-sm leading-relaxed">
                  {partner.detail[locale]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn--quiet"
              >
                <span>{partner.linkLabel[locale]}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              {partner.extraLink && (
                <a
                  href={partner.extraLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-type inline-flex items-center gap-1.5 text-sm font-medium min-h-[2.75rem]"
                >
                  <span>{partner.extraLink.label[locale]}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
