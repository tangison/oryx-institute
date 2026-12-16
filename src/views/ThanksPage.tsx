"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";

const RECOGNITIONS = {
  en: [
    {
      name: "University of Namibia",
      note: "For making national higher-education routes and prospectuses visible to the public.",
    },
    {
      name: "Namibia University of Science and Technology",
      note: "For making research, innovation and postgraduate support legible to people building their next step.",
    },
    {
      name: "International University of Management",
      note: "For setting out study choices and practical access routes for learners across Namibia.",
    },
    {
      name: "Namibian Institute of Mining and Technology",
      note: "For showing the dignity of practical trade learning, industry exposure and technical craft.",
    },
    {
      name: "Namibia Business School",
      note: "For sustaining a public business-education route and a practical conversation about leadership, accountability and work.",
    },
  ],
  af: [
    {
      name: "University of Namibia",
      note: "Vir die sigbaarmaking van nasionale hoëronderwysroetes en prospektusse vir die publiek.",
    },
    {
      name: "Namibia University of Science and Technology",
      note: "Vir die duidelike sigbaarmaking van navorsing, innovasie en nagraadse ondersteuning vir mense wat hul volgende stap bou.",
    },
    {
      name: "International University of Management",
      note: "Vir die uiteensetting van studie-opsies en praktiese toegangsroetes vir leerders regoor Namibië.",
    },
    {
      name: "Namibian Institute of Mining and Technology",
      note: "Vir die bewys van die waardigheid van praktiese ambagsleer, bedryfsblootstelling en tegniese vakmanskap.",
    },
    {
      name: "Namibia Business School",
      note: "Vir die handhawing van 'n openbare besigheidsopleidingsroete en 'n praktiese gesprek oor leierskap, aanspreeklikheid en werk.",
    },
  ],
};

export function ThanksPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const items = RECOGNITIONS[locale];

  return (
    <div>
      <PageHead
        title={
          af
            ? "Dankie dat julle die grond bou."
            : "Thank you for building the ground."
        }
        standfirst={
          af
            ? "'n Klein, onafhanklike erkenning van instellings wie se openbare werk Namibië se onderwys-, navorsings-, besigheids- en beroepsroetes meer toeganklik maak."
            : "A small, independent recognition of institutions whose public work makes Namibia's education, research, business and vocational routes easier to navigate."
        }
      />

      <section className="on-paper section">
        <div className="shell max-w-3xl">
          <p className="lede">
            {af
              ? "Dankbaarheid behoort spesifiek en waarheidsgetrou te wees. Dit is nie 'n aanspraak op vennootskap, endossement, toestemming, akkreditasie of affiliasie nie. Dit erken dat instellings die grond waarop mense leer, werk en bou, kan versterk."
              : "Gratitude should be specific and truthful. This is not a claim of partnership, endorsement, permission, accreditation or affiliation. It acknowledges that institutions strengthen the ground on which people learn, work and build."}
          </p>
        </div>
      </section>

      <section className="on-paper-2 section">
        <div className="shell">
          <h2 className="h-section mb-10">
            {af
              ? "Vir die openbare werk wat sigbaar gemaak word"
              : "For the public work made visible"}
          </h2>

          <div className="grid gap-3" data-reveal>
            {items.map((item) => (
              <div
                key={item.name}
                className="panel p-7 grid gap-3 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8 items-baseline"
              >
                <h3 className="h-sub">{item.name}</h3>
                <p className="text-[var(--ink)] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-paper section">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div className="panel p-8 grid gap-4">
            <blockquote className="pull-quote">
              {af
                ? '"Laat ons nie moeg word om goed te doen nie; want op die regte tyd sal ons maai as ons nie verslap nie."'
                : '"Let us not be weary in well doing: for in due season we shall reap, if we faint not."'}
            </blockquote>
            <p className="meta">
              {af
                ? "Galasiërs 6:9, 1933/1953 Afrikaanse Vertaling, publieke domein"
                : "Galatians 6:9, King James Version, public domain"}
            </p>
          </div>

          <div className="grid gap-4 content-center">
            <h2 className="h-sub">
              {af ? "Oryx se eie pad" : "Oryx's own path"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Oryx se eie pad is afsonderlik. Ons werk onderneming-eerste. Navorsing, praktyk en ondernemings toets werk in werklike omstandighede. Ons bly apart van die instellings wat hier genoem word, en ons toekomstige registrasie as opleidingsverskaffer bly beplan en onbevestig."
                : "Oryx takes a separate path. We work venture-first. Research, practice and ventures test work in real conditions. We remain separate from the institutions named here, and future training-provider registration remains planned and unconfirmed."}
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <AppLink href={`${prefix}/status`} className="btn--quiet">
                <span>
                  {af ? "Lees Oryx se huidige status" : "Read Oryx's current status"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
              <AppLink href={`${prefix}/institutions`} className="btn--quiet">
                <span>
                  {af
                    ? "Lees die instellingverwysings"
                    : "Read the institution references"}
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
