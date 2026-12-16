"use client";

import { useState } from "react";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { trackEvent } from "../lib/analytics";

export function CornerSpaVenturePage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const [counterLoaded, setCounterLoaded] = useState(false);

  const homeHref = af ? "/af" : "/";

  return (
    <div>
      <PageHead
        breadcrumbs={[
          { label: af ? "Tuis" : "Home", href: homeHref },
          { label: af ? "Ondernemings" : "Ventures", href: `${prefix}/ventures` },
          { label: "Corner Spa" },
        ]}
        title="Corner Spa"
        standfirst={
          af
            ? "Oryx se eerste bedrywige onderneming, saam met Mendozer Investments in Windhoek bedryf."
            : "Oryx's first operating venture, run with Mendozer Investments in Windhoek."
        }
      >
        <p className="meta mt-4">
          {af ? "Bedrywende onderneming" : "Operating venture"}
        </p>
      </PageHead>

      <section
        id="corner-spa-overview"
        data-chapter={af ? "Die onderneming" : "The venture"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af
                ? "'n Bedrywige onderneming met sy eie toonbank."
                : "An operating venture with its own counter."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Mendozer se platform bedien die spa se eie webwerf by spa.mendozer.com. Daardie toonbank is hieronder ingebed en open ook volskerm by oryxinstitute.org/corner-spa. Besprekings- en diensbesonderhede bly op die spa se eie webwerf."
                : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. Mendozer's platform serves the spa's own website at spa.mendozer.com. That counter is embedded below, and it also opens full screen at oryxinstitute.org/corner-spa. Booking and service details stay on the spa's own site."}
            </p>
          </div>

          <div className="grid gap-6">
            <div className="panel p-6">
              <h3 className="h-sub mb-2">
                {af ? "Die toonbank" : "The counter"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Mendozer se platform bedien die winkelvenster, en hierdie bladsy bed dit in. Die spa-adres bly onder die raam beskikbaar as dit nie kan laai nie."
                  : "Mendozer's platform serves the storefront, and this page embeds it. The spa address remains available below the frame if it cannot load."}
              </p>
            </div>
            <div className="panel p-6">
              <h3 className="h-sub mb-2">
                {af ? "Die werkomgewing" : "The working setting"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Corner Spa is 'n bedrywige omgewing vir praktiese besigheids- en dienswerk. Die spa se eie kliëntbesprekings- en diensbesonderhede bly op sy eie webwerf."
                  : "Corner Spa is an operating setting for practical business and service work. The spa's own customer-facing booking and service details remain on its own site."}
              </p>
            </div>
            <div className="panel p-6">
              <h3 className="h-sub mb-2">
                {af ? "Die openbare rekord" : "The public record"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Corner Spa is in bedryf. Oryx publiseer nie 'n openingsdatum of openbare straatadres vir die spa nie."
                  : "Corner Spa is operating. Oryx does not publish an opening date or public street address for the spa."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Corner Spa Counter */}
      <section
        id="corner-spa-counter"
        data-chapter={af ? "Die toonbank" : "The counter"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
            <div>
              <h2 className="h-section">
                {af
                  ? "Die Corner Spa-toonbank"
                  : "The Corner Spa counter"}
              </h2>
              <p className="meta mt-1">spa.mendozer.com</p>
            </div>
            {counterLoaded && (
              <button
                type="button"
                className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
                onClick={() => setCounterLoaded(false)}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{af ? "Sluit toonbank" : "Close counter"}</span>
              </button>
            )}
          </div>

          <div className="panel p-8 md:p-10 grid gap-5">
            {!counterLoaded ? (
              <div className="grid gap-4 max-w-xl">
                <p className="text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Corner Spa word deur Mendozer by spa.mendozer.com bedien. Om die toonbank oop te maak, laai daardie afsonderlike diens."
                    : "Corner Spa is served by Mendozer at spa.mendozer.com. Opening the counter loads that separate service."}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      trackEvent("spa_counter_load", { surface: "venture", locale });
                      setCounterLoaded(true);
                    }}
                  >
                    {af
                      ? "Laai die Corner Spa-toonbank"
                      : "Load the Corner Spa counter"}
                  </button>
                  <a
                    href="https://spa.mendozer.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    <span>spa.mendozer.com</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid gap-4" data-ui>
                <div className="bg-white overflow-hidden">
                  <iframe
                    src="https://spa.mendozer.com"
                    title="Corner Spa counter at spa.mendozer.com"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="clipboard-write"
                    className="w-full h-[36rem] border-0"
                  />
                </div>
                <p className="text-sm text-[var(--ink)]">
                  {af
                    ? "Die toonbank word deur Mendozer bedien. As dit nie hier gelaai het nie, is die spa se eie adres "
                    : "The counter is served by Mendozer. If it has not loaded here, the spa's own address is "}
                  <a
                    href="https://spa.mendozer.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-type inline-flex items-center gap-1"
                  >
                    <span>spa.mendozer.com</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="corner-spa-status"
        data-chapter={af ? "Status" : "Status"}
        className="on-paper section"
      >
        <div className="shell grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="grid gap-3" data-reveal>
            <h2 className="h-section">{af ? "Status" : "Status"}</h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Corner Spa is Oryx se eerste bedrywige onderneming, saam met Mendozer Investments bedryf. Die spa se eie webwerf, spa.mendozer.com, bevat die spyskaart en pryse; besprekings werk op WhatsApp. Die volledige nota met die pryslys is op die blog."
                : "Corner Spa is Oryx's first operating venture, run with Mendozer Investments. It is an operating setting for practical business and service work. The spa's own site, spa.mendozer.com, carries the menu and the prices; bookings run on WhatsApp. The full note with the price list is on the blog."}
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <AppLink href={`${prefix}/corner-spa`} className="btn--quiet">
                <span>
                  {af ? "Open Corner Spa volskerm" : "Open Corner Spa full screen"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
              <AppLink
                href={`${prefix}/blog/corner-spa`}
                className="btn--quiet"
              >
                <span>
                  {af ? "Lees die blognota" : "Read the blog note"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <div className="flex flex-wrap gap-4" data-reveal>
            <AppLink href={`${prefix}/apply`} className="btn">
              {af ? "Skryf aan die kantoor" : "Write to the office"}
            </AppLink>
            <AppLink href={`${prefix}/ventures`} className="btn btn--outline">
              {af ? "Terug na ondernemings" : "Back to ventures"}
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
