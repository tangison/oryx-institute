"use client";

import { useSyncExternalStore } from "react";
import { AppLink, useRouter } from "../context/RouterContext";
import {
  readConsent,
  subscribeConsent,
  writeConsent,
} from "../lib/consent";

const emptySubscribe = () => () => {};

export function CookieBanner() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => null
  );

  if (!hydrated || consent !== null) {
    return null;
  }

  return (
    <aside
      aria-label={af ? "Koekievoorkeur" : "Cookie preference"}
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-[4.5rem] sm:w-[23.5rem] z-[76]"
    >
      <div className="glass-panel p-3.5 sm:p-4 grid gap-2.5">
        <p className="text-xs sm:text-[0.8125rem] text-[var(--ink)] leading-snug">
          {af
            ? "Slegs noodsaaklike blaaierberging vir tema en voorkeur, sonder advertensiekoekies. Lees ons "
            : "Essential browser storage only for theme and preference, with no ad trackers. Read our "}
          <AppLink
            href={`${prefix}/legal/cookies`}
            className="link-type font-medium"
          >
            {af ? "koekiebeleid" : "cookie policy"}
          </AppLink>
          .
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => writeConsent("accepted")}
            className="btn btn--sm min-h-[2.75rem]"
          >
            {af ? "Aanvaar" : "Accept"}
          </button>
          <button
            type="button"
            onClick={() => writeConsent("declined")}
            className="btn btn--outline btn--sm min-h-[2.75rem]"
          >
            {af ? "Weier" : "Decline"}
          </button>
        </div>
      </div>
    </aside>
  );
}
