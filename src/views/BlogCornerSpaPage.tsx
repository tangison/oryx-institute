"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { JsonLd } from "../components/JsonLd";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { CORNER_SPA_PRICES, OFFICE_CONTACT } from "../data/site";
import { STORY_MEDIA } from "../lib/media";
import { buildArticleSchema } from "../lib/schema";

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
      <JsonLd data={buildArticleSchema(locale)} />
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
            ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Sien die huidige dienslys en hoe om te bespreek."
            : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. See the current service menu and how to book."
        }
      >
        <p className="meta">5 November 2026</p>
      </PageHead>

      <article className="on-paper section">
        <div className="shell grid gap-14 max-w-4xl">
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
                ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Dit is 'n bedrywige omgewing vir praktiese besigheids- en dienswerk in Windhoek. Hierdie nota verduidelik die behandelings, hoe om te bespreek en waar om dit aanlyn te vind."
                : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. It is an operating setting for practical business and service work in Windhoek. This post explains what it offers, how to book, and where to find it online."}
            </p>
          </div>

          <section
            id="blog-spa-menu"
            data-chapter={af ? "Wat jy kan bespreek" : "What you can book"}
            className="grid gap-6"
          >
            <h2 className="h-section">
              {af ? "Wat jy kan bespreek" : "What you can book"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die spyskaart lys vier masserings, twee naelbehandelings en ses wasbehandelings, elk met 'n gepubliseerde prys. Gesigsbehandelings is op versoek beskikbaar. Masserings duur 30 minute teen N$ 250 of 60 minute teen N$ 450 en N$ 500, plus 'n lemoengras vollyfmassering teen N$ 700. Naels dek jel-oorleggings en volle jel met punte. Was dek bolip, ken, halwe bene, volle bene en onderarms."
                : "The menu lists four massages, two nail treatments and six waxing services, each with a published price. Facials are also available on request. Massages run for 30 minutes at N$ 250 or 60 minutes at N$ 450 and N$ 500, plus a lemon grass full body massage at N$ 700. Nails cover gel overlays and full cover gel with tips. Waxing covers the upper lip, chin, half legs, full legs and underarms."}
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

          {/* Prices */}
          <section
            id="blog-spa-prices"
            data-chapter={af ? "Pryse" : "Prices"}
            className="grid gap-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="h-section">{af ? "Pryse" : "Prices"}</h2>
                <p className="meta mt-1">
                  {af
                    ? "Alle pryse is in Namibiese dollar."
                    : "All prices are in Namibian dollars."}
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

            <div aria-label={af ? "Behandelingspryse" : "Treatment prices"}>
              <div className="px-4 py-2.5 flex justify-between meta" aria-hidden="true">
                <span>{af ? "Behandeling" : "Treatment"}</span>
                <span>{af ? "Prys" : "Price"}</span>
              </div>
              <ul className="grid gap-1.5">
                {visiblePrices.map((row) => (
                  <li key={row.treatment}>
                    <a
                      href={`https://wa.me/264816234788?text=${encodeURIComponent(
                        `Hello Corner Spa, I would like to enquire about ${row.treatment}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        af
                          ? `Bespreek ${row.treatment} (${row.price}) op WhatsApp`
                          : `Enquire about ${row.treatment} (${row.price}) on WhatsApp`
                      }
                      className="panel-interactive px-4 py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-[var(--ink)]">{row.treatment}</span>
                      <span className="tnum text-sm font-medium text-[var(--maroon-ink)] whitespace-nowrap">
                        {row.price}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="blog-spa-booking"
            data-chapter={af ? "Hoe om te bespreek" : "How to book"}
            className="grid gap-6"
          >
            <h2 className="h-section">
              {af ? "Hoe om te bespreek" : "How to book"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Bespreking werk op WhatsApp. Kies enige behandeling op die pryslys en 'n boodskap open met daardie behandeling reeds ingevul. Jy druk net stuur. Niks wat jy tik word op die webwerf gestoor nie. Jy kan ook bel of 'n boodskap stuur by "
                : "Booking happens on WhatsApp. Tap any treatment on the price list and a message opens with that treatment already filled in. You only press send. Nothing you type is stored on the site. You can also call or message on "}
              <a href="tel:+264816234788" className="link-type tnum">
                +264 81 623 4788
              </a>
              .
            </p>
          </section>

          <div className="grid gap-4">
            <h2 className="h-section">
              {af ? "Wie is daaragter" : "Who is behind it"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Dit is 'n bedrywige omgewing vir praktiese besigheids- en dienswerk."
                : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. It is an operating setting for practical business and service work."}
            </p>
          </div>

          <section
            id="blog-spa-addresses"
            data-chapter={af ? "Een webwerf, twee adresse" : "One site, two addresses"}
            className="grid gap-6"
          >
            <h2 className="h-section">
              {af ? "Een webwerf, twee adresse" : "One site, two addresses"}
            </h2>
            <p className="text-[var(--ink)] measure leading-relaxed">
              {af
                ? "Die Corner Spa-webwerf leef by "
                : "The Corner Spa website lives at "}
              <a
                href="https://spa.mendozer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type"
              >
                spa.mendozer.com
              </a>
              {af ? ". Jy kan dit ook besoek vanaf " : ". You can also visit it from "}
              <AppLink href={`${prefix}/corner-spa`} className="link-type">
                oryxinstitute.org/corner-spa
              </AppLink>
              {af
                ? ", waar dieselfde webwerf volskerm binne die Oryx-webwerf vertoon word."
                : ", where the same site is shown full screen inside the Oryx website."}
            </p>
          </section>

          <div className="panel p-7 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="h-sub mb-2">
                {af ? "Kontak Oryx Instituut" : "Contact Oryx Institute"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Vir vrae oor Oryx Instituut self, bel of stuur 'n boodskap aan "
                  : "For questions about Oryx Institute itself, call or message "}
                <a href={OFFICE_CONTACT.phoneHref} className="link-type tnum">
                  {OFFICE_CONTACT.phoneDisplay} (+264 83 676 4338)
                </a>
                {af
                  ? ". Vir besprekings by Corner Spa, gebruik +264 81 623 4788."
                  : ". For bookings at Corner Spa, use +264 81 623 4788."}
              </p>
            </div>
            <div className="grid gap-2 text-sm content-start">
              <p className="meta">{af ? "Amptelike skakels" : "Official links"}</p>
              <a
                href="https://spa.mendozer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type"
              >
                Corner Spa, spa.mendozer.com
              </a>
              <a
                href="https://mendozer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type"
              >
                Mendozer Investments, mendozer.com
              </a>
              <a
                href="https://wa.me/264816234788"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type"
              >
                {af
                  ? "Bespreek op WhatsApp, wa.me/264816234788"
                  : "Book on WhatsApp, wa.me/264816234788"}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <AppLink href={`${prefix}/corner-spa`} className="btn">
              <span>{af ? "Open Corner Spa" : "Open Corner Spa"}</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </AppLink>
            <a
              href="https://spa.mendozer.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline inline-flex items-center gap-2"
            >
              <span>spa.mendozer.com</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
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
