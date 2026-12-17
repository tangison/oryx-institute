"use client";

import { ArrowRight } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";

export function CornerSpaVenturePage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";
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
            ? "Die Corner Spa-projek in Windhoek is nou voltooi. Oryx Instituut verlaat die projek en staak sy werk daar."
            : "The Corner Spa project in Windhoek is now complete. Oryx Institute is exiting the project and discontinuing its work there."
        }
      >
        <p className="meta mt-4">
          {af ? "Projek voltooi · Uittrede aangeteken" : "Project complete · Exit recorded"}
        </p>
      </PageHead>

      <section
        id="corner-spa-overview"
        data-chapter={af ? "Die onderneming" : "Completion record"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
          <div className="grid gap-4" data-reveal>
            <h2 className="h-section">
              {af
                ? "Projek voltooi; Oryx staak werk."
                : "Project complete; Oryx discontinuing work."}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Corner Spa het gedien as Oryx se eerste bedrywige onderneming in Windhoek om diensprysbepaling, operasionele werkvloeie en klantvraag op die vloer te toets. Met die voltooiing van die projek verlaat Oryx Instituut die onderneming en staak alle verdere werk by Corner Spa."
                : "Corner Spa served as Oryx's first operating venture in Windhoek to test service pricing, floor operations and direct client demand. With the completion of this project phase, Oryx Institute is exiting the Corner Spa project and discontinuing all ongoing work there."}
            </p>
          </div>

          <div className="grid gap-6">
            <div className="panel p-6">
              <h3 className="h-sub mb-2">
                {af ? "Huidige status" : "Current status"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Die Corner Spa-projek is voltooi (17 Des. 2026). Oryx Instituut neem nie meer kliëntbesprekings of operasionele bestuur vir Corner Spa waar nie."
                  : "The Corner Spa project is complete (17 Dec 2026). Oryx Institute no longer handles client bookings or ongoing operational work for Corner Spa."}
              </p>
            </div>
            <div className="panel p-6">
              <h3 className="h-sub mb-2">
                {af ? "Wat bewaar word" : "Archive & menu study"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Die gedokumenteerde behandelingslys en Namibiese dollarpryse wat tydens die projek aangeteken is, bly beskikbaar op Oryx se blog as deel van sy publieke navorsingsargief."
                  : "The documented service menu and Namibian dollar pricing recorded during the project remain available on Oryx's blog as part of its public field archive."}
              </p>
            </div>
            <div className="panel p-6">
              <h3 className="h-sub mb-2">
                {af ? "Openbare register" : "Public record"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Hierdie oorgang word met datums in die Openbare Register aangeteken sodat vennote, kliënte en reguleerders duidelikheid oor Oryx se omvang behou."
                  : "This transition is dated and logged in Oryx's Public Register so partners, clients and regulators maintain an exact record of Oryx's active scope."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="corner-spa-status"
        data-chapter={af ? "Argief" : "Archive"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="grid gap-3" data-reveal>
            <h2 className="h-section">
              {af ? "Gedokumenteerde pryslys en volgende stappe" : "Documented study and next steps"}
            </h2>
            <p className="measure text-[var(--ink)]">
              {af
                ? "Lees die volledige argiefnota oor die Corner Spa-prysstruktuur of kyk na die Openbare Register vir nuwe ondernemings."
                : "Read the documented archive note on the Corner Spa service pricing study or check the Public Register for upcoming ventures."}
            </p>
            <div className="flex flex-wrap gap-6 pt-2">
              <AppLink
                href={`${prefix}/blog/corner-spa`}
                className="btn--quiet"
              >
                <span>
                  {af ? "Lees die argiefnota" : "Read the archive note"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
              <AppLink href={`${prefix}/register`} className="btn--quiet">
                <span>
                  {af ? "Sien Openbare Register" : "View Public Register"}
                </span>
                <span className="arr" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </span>
              </AppLink>
            </div>
          </div>

          <div className="flex flex-wrap gap-4" data-reveal>
            <AppLink href={`${prefix}/ventures`} className="btn">
              {af ? "Terug na ondernemings" : "Back to ventures"}
            </AppLink>
            <AppLink href={`${prefix}/contact`} className="btn btn--outline">
              {af ? "Kontak kantoor" : "Contact office"}
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
