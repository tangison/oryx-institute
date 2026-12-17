"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";

export function CornerSpaFullscreenPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <header className="bg-[var(--paper-2)] px-6 py-4 flex items-center justify-between gap-4 border-b border-[var(--rule)]">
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
          <span>{af ? "Projek voltooi" : "Project complete"}</span>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="flex-1 flex flex-col items-center justify-center p-6 gap-4"
      >
        <div className="panel max-w-lg w-full p-8 md:p-10 grid gap-5">
          <p className="meta">17 {af ? "Desember 2026" : "December 2026"}</p>
          <h1 className="h-section">
            {af ? "Corner Spa-projek voltooi." : "Corner Spa project complete."}
          </h1>
          <p className="text-[var(--ink)] leading-relaxed">
            {af
              ? "Die Corner Spa-projek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar. Die regstreekse inbedding is afgeteken."
              : "The Corner Spa project is now complete. Oryx Institute is exiting the project and discontinuing its work there. The live storefront frame has been retired."}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <AppLink href={`${prefix}/ventures/corner-spa`} className="btn">
              <span>{af ? "Lees voltooiingsrekord" : "Read completion record"}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
            <AppLink href={`${prefix}/blog/corner-spa`} className="btn btn--outline">
              <span>{af ? "Argiefnota" : "Archive note"}</span>
            </AppLink>
          </div>
        </div>
      </main>
    </div>
  );
}
