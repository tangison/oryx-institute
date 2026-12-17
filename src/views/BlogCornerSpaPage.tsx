"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { CORNER_SPA_PRICES, OFFICE_CONTACT } from "../data/site";
import { STORY_MEDIA } from "../lib/media";

type TreatmentFilter = "all" | "massage" | "nails-waxing";

export function BlogCornerSpaPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const [filter, setFilter] = useState<TreatmentFilter>("all");

  const homeHref = af ? "/af" : "/";

  const visiblePrices = useMemo(() => {
    if (filter === "all") return CORNER_SPA_PRICES;
    if (filter === "massage") {
      return CORNER_SPA_PRICES.filter((row) =>
        row.treatment.toLowerCase().includes("massage")
      );
    }
    return CORNER_SPA_PRICES.filter(
      (row) => !row.treatment.toLowerCase().includes("massage")
    );
  }, [filter]);

  return (
    <div>
      <PageHead
        breadcrumbs={[
          { label: af ? "Tuis" : "Home", href: homeHref },
          { label: "Blog", href: `${prefix}/blog` },
          { label: "Corner Spa" },
        ]}
        title={
          af
            ? "Corner Spa, Oryx se eerste bedrywige onderneming"
            : "Corner Spa, Oryx's first operating venture"
        }
        standfirst={
          af
            ? "Argiefrekord: die Corner Spa-projek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar."
            : "Archive record: the Corner Spa project is now complete. Oryx Institute is exiting the project and discontinuing its work there."
        }
      >
        <p className="meta">
          {af ? "5 November 2026 · Projek voltooi 17 Des. 2026" : "5 November 2026 · Project completed 17 Dec 2026"}
        </p>
      </PageHead>

      <article className="on-paper section">
        <div className="shell grid gap-14 max-w-4xl">
          <div className="panel p-6 md:p-8 grid gap-2 border-l-4 border-l-[var(--maroon)]">
            <p className="meta text-[var(--maroon-ink)]">
              {af ? "Projekstatus · 17 Desember 2026" : "Project notice · 17 December 2026"}
            </p>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Die Corner Spa-projek is nou voltooi. Oryx Instituut verlaat die projek en staak alle bedryfswerk daar. Die behandelingslys en pryse hieronder word uitsluitlik as 'n historiese veldargief bewaar."
                : "The Corner Spa project is now complete. Oryx Institute is exiting the project and discontinuing its work there. The treatment menu and pricing schedule below are retained strictly as a completed field archive."}
            </p>
          </div>

          <div className="plate aspect-[16/9]">
            <SafeImage
              src={STORY_MEDIA.spaMinimalLinenStone}
              alt={
                af
                  ? "Ultra-minimalistiese Corner Spa-hoek met sandsteenkom, gevoude roomkleurige katoenhanddoeke en een amberbottel in warm lig"
                  : "Ultra-minimalist Corner Spa room with carved limestone basin, neatly stacked cream cotton towels and a single amber glass bottle"
              }
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="img-aperture" aria-hidden="true" />
          </div>

          <div className="article">
            <p>
              {af
                ? "Corner Spa was Oryx se eerste bedrywige onderneming in Windhoek om diensprysbepaling, skedulering en kliëntevraag onder werklike toestande te bestudeer. Hierdie argiefnota dokumenteer die behandelingslys en pryse wat tydens die projek getoets is."
                : "Corner Spa was Oryx's first operating venture in Windhoek to test service pricing, scheduling and client demand under real operating conditions. This archive note documents the service menu and price points examined during the project."}
            </p>
          </div>

          <section
            id="blog-spa-menu"
            data-chapter={af ? "Gedokumenteerde spyskaart" : "Documented menu"}
            className="grid gap-6"
          >
            <h2 className="h-section">
              {af ? "Gedokumenteerde dienste" : "Documented services"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die gedokumenteerde spyskaart het vier masserings, twee naelbehandelings en ses wasbehandelings gelys, elk met 'n gepubliseerde prys in Namibiese dollar. Masserings het 30 minute teen N$ 250 of 60 minute teen N$ 450 en N$ 500 geduur, plus 'n lemoengras vollyfmassering teen N$ 700."
                : "The documented menu listed four massages, two nail treatments and six waxing services, each with a published Namibian dollar rate. Massages ran 30 minutes at N$ 250 or 60 minutes at N$ 450 and N$ 500, alongside a lemon grass full body massage at N$ 700."}
            </p>
            <div className="plate aspect-[16/9] mt-2">
              <SafeImage
                src={STORY_MEDIA.oryxMinimalBowl}
                alt={
                  af
                    ? "Minimalistiese sandsteen- en keramiekbak op warm hout in sagte daglig by Corner Spa Windhoek"
                    : "Minimalist handcrafted stone and ceramic treatment bowl resting on warm timber in quiet morning light"
                }
                className="w-full h-full object-cover"
              />
              <div className="img-aperture" aria-hidden="true" />
            </div>
          </section>

          <section
            id="blog-spa-prices"
            data-chapter={af ? "Argiefpryse" : "Archive prices"}
            className="grid gap-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="h-section">
                  {af ? "Gedokumenteerde pryse (Argief)" : "Documented prices (Archive)"}
                </h2>
                <p className="meta mt-1">
                  {af
                    ? "Historiese Namibiese dollar-verwysing · Besprekings gesluit."
                    : "Historical Namibian dollar schedule · Oryx project complete."}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label={af ? "Filter dienslys" : "Filter treatments"}
              >
                <button
                  type="button"
                  aria-pressed={filter === "all"}
                  className={
                    filter === "all"
                      ? "btn btn--sm"
                      : "btn btn--outline btn--sm"
                  }
                  onClick={() => setFilter("all")}
                >
                  {af ? "Alles" : "All"}
                </button>
                <button
                  type="button"
                  aria-pressed={filter === "massage"}
                  className={
                    filter === "massage"
                      ? "btn btn--sm"
                      : "btn btn--outline btn--sm"
                  }
                  onClick={() => setFilter("massage")}
                >
                  {af ? "Masserings" : "Massages"}
                </button>
                <button
                  type="button"
                  aria-pressed={filter === "nails-waxing"}
                  className={
                    filter === "nails-waxing"
                      ? "btn btn--sm"
                      : "btn btn--outline btn--sm"
                  }
                  onClick={() => setFilter("nails-waxing")}
                >
                  {af ? "Naels en was" : "Nails and waxing"}
                </button>
              </div>
            </div>

            <div aria-label={af ? "Gedokumenteerde behandelingspryse" : "Documented archive treatment prices"}>
              <div className="px-4 py-2.5 flex justify-between meta" aria-hidden="true">
                <span>{af ? "Behandeling" : "Treatment"}</span>
                <span>{af ? "Prys (Argief)" : "Price (Archive)"}</span>
              </div>
              <ul className="grid gap-1.5">
                {visiblePrices.map((row) => (
                  <li
                    key={row.treatment}
                    className="panel px-4 py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <span className="text-[var(--ink)]">{row.treatment}</span>
                    <span className="tnum text-sm font-medium text-[var(--maroon-ink)] whitespace-nowrap">
                      {row.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="blog-spa-exit"
            data-chapter={af ? "Projek-uittrede" : "Project exit"}
            className="grid gap-6"
          >
            <h2 className="h-section">
              {af ? "Voltooiing en uittrede" : "Completion and exit"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die Corner Spa-projek is nou voltooi. Oryx Instituut verlaat die projek en staak alle verdere werk by Corner Spa vanaf Desember 2026. Navrae oor Oryx Instituut se navorsing en nuwe ondernemings kan direk aan die Windhoek-kantoor gerig word."
                : "The Corner Spa project is now complete. Oryx Institute is exiting the project and discontinuing its work there as of December 2026. Enquiries regarding Oryx Institute's ongoing research, practice or future ventures go directly to the Windhoek office."}
            </p>
          </section>

          <div className="panel p-7 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="h-sub mb-2">
                {af ? "Kontak Oryx Instituut" : "Contact Oryx Institute"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Vir vrae oor Oryx Instituut se publieke register of navorsing, skakel of stuur 'n boodskap aan "
                  : "For questions about Oryx Institute's public register or research archive, call or message "}
                <a href={OFFICE_CONTACT.phoneHref} className="link-type tnum">
                  {OFFICE_CONTACT.phoneDisplay} (+264 83 676 4338)
                </a>
                .
              </p>
            </div>
            <div className="grid gap-2 text-sm content-start">
              <p className="meta">{af ? "Argiefskakels" : "Archive links"}</p>
              <AppLink href={`${prefix}/ventures/corner-spa`} className="link-type">
                {af ? "Corner Spa voltooiingsrekord" : "Corner Spa completion record"}
              </AppLink>
              <AppLink href={`${prefix}/register`} className="link-type">
                {af ? "Die Openbare Register" : "The Public Register"}
              </AppLink>
              <AppLink href={`${prefix}/ventures`} className="link-type">
                {af ? "Oryx Ondernemings" : "Oryx Ventures"}
              </AppLink>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <AppLink href={`${prefix}/ventures/corner-spa`} className="btn">
              <span>{af ? "Lees voltooiingsrekord" : "Read completion record"}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/ventures`} className="btn btn--outline">
              {af ? "Alle ondernemings" : "All ventures"}
            </AppLink>
            <AppLink
              href={`${prefix}/blog`}
              className="btn--quiet self-center ml-auto"
            >
              <span>{af ? "Alle notas" : "All notes"}</span>
              <span className="arr" aria-hidden="true">
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
              </span>
            </AppLink>
          </div>
        </div>
      </article>
    </div>
  );
}
