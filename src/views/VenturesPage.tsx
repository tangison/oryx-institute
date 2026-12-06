"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { PartnerStrip } from "../components/PartnerStrip";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT } from "../data/site";
import { STORY_MEDIA } from "../lib/media";

export function VenturesPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div>
      <PageHead
        title={
          af
            ? "Werklike kliënte toets die model."
            : "Real customers test the model."
        }
        standfirst={
          af
            ? "Oryx bedryf klein maatskappye om Namibiese sektore van die vloer af te leer ken. Elke onderneming bedien betalende kliënte en word met datums in die openbare register aangeteken."
            : "Oryx runs small operating companies to study Namibian sectors from the floor up. Each venture serves paying customers and enters the public register with dates."
        }
      />

      <section
        id="how-ventures-work"
        data-chapter={af ? "Hoe dit werk" : "How ventures work"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center">
          <figure className="plate aspect-[4/3]">
            <SafeImage
              src={STORY_MEDIA.minimalTravertineBowl}
              alt={
                af
                  ? "Owambo-kleipot, Kolmanskop-sanddeur, Namibiese granietmonoliet en Welwitschia-plant rondom die maroen Oryx-wasseël"
                  : "Namibian artifact quartet pairing an Owambo clay vessel, Kolmanskop doorway, stone monolith and Welwitschia mirabilis with the maroon Oryx wax seal"
              }
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="img-aperture" aria-hidden="true" />
          </figure>
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af ? "Hoe ondernemings werk" : "How ventures work"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "'n Onderneming gee die instituut direkte ervaring van diens aan kliënte in 'n sektor. Oryx teken ondernemings as bedrywige werk aan en beskryf hul status openbaar."
                : "A venture gives the institute direct experience of serving customers in a sector. Oryx records ventures as operating work and describes their status publicly."}
            </p>
          </div>
        </div>
      </section>

      <section
        id="work-on-floor"
        data-chapter={af ? "Werk op die vloer" : "Corner Spa"}
        className="on-celadon section"
      >
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af ? "Die werk op die vloer" : "The work on the floor"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Dit is 'n bedrywige omgewing vir praktiese besigheids- en dienswerk. Besprekings- en diensbesonderhede bly op die spa se eie webwerf."
                : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. It is an operating setting for practical business and service work. Booking and service details stay on the spa's own site."}
            </p>
          </div>

          <div className="panel p-8 grid gap-4">
            <h3 className="h-sub">Corner Spa</h3>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Corner Spa bedien daagliks kliënte in Windhoek saam met Mendozer Investments, met gepubliseerde behandelingspryse in Namibiese dollar en WhatsApp-besprekings. Die spa se eie toonbank leef op Mendozer se platform by spa.mendozer.com en kan regstreeks op hierdie webwerf oopgemaak word."
                : "Corner Spa serves daily clients in Windhoek alongside Mendozer Investments, with a published Namibian dollar treatment menu and WhatsApp booking. Its live counter runs on Mendozer's platform at spa.mendozer.com and opens directly on this site."}
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <AppLink href={`${prefix}/corner-spa`} className="btn--quiet">
                <span>{af ? "Verken Corner Spa" : "Explore Corner Spa"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
              <AppLink
                href={`${prefix}/ventures/corner-spa`}
                className="btn--quiet"
              >
                <span>
                  {af ? "Die onderneming-bladsy" : "The venture page"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section
        id="venture-partners"
        data-chapter={af ? "Vennote" : "Partners"}
        className="on-paper-2 section"
      >
        <div className="shell">
          <PartnerStrip compact />
        </div>
      </section>

      <section
        id="ventures-next"
        data-chapter={af ? "Volgende" : "Next"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-10 md:grid-cols-2 items-center">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">{af ? "Volgende" : "Next"}</h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Die volgende onderneming is nog nie genoem nie. Wanneer een oopmaak, kom die opening met sy datum in die register. Toekomstige ondernemings sal by die register gevoeg word wanneer dit oopmaak."
                : "The next venture is not named yet. When one opens, the opening enters the register with its date. Future ventures will be added to the register when they open."}
            </p>
            <div className="pt-2">
              <AppLink href={`${prefix}/register`} className="btn--quiet">
                <span>{af ? "Lees die register" : "Read the register"}</span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <div className="panel p-8 grid gap-4">
            <h3 className="h-sub">
              {af
                ? "'n Sektor wat Oryx volgens jou moet toets?"
                : "A sector you think Oryx should test?"}
            </h3>
            <p className="text-[var(--ink)] text-sm">
              {af
                ? "Lig die Marknavorsingskantoor in."
                : "Brief the Market R&D desk."}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href={`mailto:${OFFICE_CONTACT.email}`} className="btn">
                {af ? "Skryf aan die kantoor" : "Write to the office"}
              </a>
              <AppLink
                href={`${prefix}/apply?interest=market-rd`}
                className="btn btn--outline"
              >
                {af ? "Stuur 'n sektoropdrag" : "Send a sector brief"}
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
