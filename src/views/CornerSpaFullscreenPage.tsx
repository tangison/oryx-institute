"use client";

import { useState } from "react";
import { ArrowLeft, ExternalLink, X } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import { trackEvent } from "../lib/analytics";

export function CornerSpaFullscreenPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <header className="bg-[var(--paper-2)] px-6 py-4 flex items-center justify-between gap-4">
        <AppLink
          href={`${prefix}/ventures/corner-spa`}
          className="btn--quiet inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {af ? "Terug na Oryx Instituut" : "Back to Oryx Institute"}
          </span>
        </AppLink>

        <div className="meta flex items-center gap-3">
          <span>Corner Spa</span>
          <span>spa.mendozer.com</span>
        </div>

        <div className="flex items-center gap-3">
          {loaded && (
            <button
              type="button"
              className="btn btn--outline btn--sm inline-flex items-center gap-1.5"
              onClick={() => setLoaded(false)}
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{af ? "Sluit toonbank" : "Close counter"}</span>
            </button>
          )}
          <a
            href="https://spa.mendozer.com"
            target="_blank"
            rel="noopener noreferrer"
            className="link-type text-sm inline-flex items-center gap-1.5"
          >
            <span>{af ? "Open ekstern" : "Open external"}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="flex-1 flex flex-col items-center justify-center p-6 gap-4"
      >
        {!loaded ? (
          <div className="panel max-w-lg w-full p-8 md:p-10 grid gap-5">
            <h1 className="h-section">
              {af ? "Corner Spa-toonbank." : "Corner Spa counter."}
            </h1>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Corner Spa word deur Mendozer by spa.mendozer.com bedien. Om die toonbank oop te maak, laai daardie afsonderlike diens."
                : "Corner Spa is served by Mendozer at spa.mendozer.com. Opening the counter loads that separate service."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  trackEvent("spa_counter_load", { surface: "fullscreen", locale });
                  setLoaded(true);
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
          <div className="w-full flex-1 flex flex-col gap-3" data-ui>
            <iframe
              src="https://spa.mendozer.com"
              title="Corner Spa"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="clipboard-write"
              className="w-full flex-1 min-h-[calc(100dvh-9rem)] border-0 bg-white"
            />
            <p className="text-xs text-[var(--ink)] text-center">
              {af
                ? "Bedien deur Mendozer. As die raam geblokkeer word, open "
                : "Served by Mendozer. If the frame is blocked by your browser, open "}
              <a
                href="https://spa.mendozer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type"
              >
                spa.mendozer.com
              </a>
              .
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
