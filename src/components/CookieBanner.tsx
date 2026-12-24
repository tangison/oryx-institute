"use client";

import { useEffect, useSyncExternalStore } from "react";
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

  const shouldShow = hydrated && consent === null;

  useEffect(() => {
    document.documentElement.dataset.cookiePending = shouldShow
      ? "true"
      : "false";
    return () => {
      document.documentElement.dataset.cookiePending = "false";
    };
  }, [shouldShow]);

  if (!shouldShow) {
    return null;
  }

  return (
    <aside
      aria-label={af ? "Koekievoorkeur" : "Cookie preference"}
      className="cookie-banner-wrap fixed bottom-0 left-0 right-0 sm:left-[clamp(0.85rem,2.5vw,1.75rem)] sm:right-auto sm:bottom-[max(1rem,env(safe-area-inset-bottom))] sm:w-[min(23rem,calc(100vw-19rem))] z-[76]"
    >
      <div className="bg-[var(--white)] border-t sm:border border-[var(--glass-border-strong)] px-3 py-2 sm:p-4 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-2.5 sm:gap-3">
        <p className="text-[11px] sm:text-[0.8125rem] text-[var(--ink)] leading-tight sm:leading-snug min-w-0">
          <span className="sm:hidden">
            {af ? "Koekies vir tema. " : "Storage for theme. "}
          </span>
          <span className="hidden sm:inline">
            {af
              ? "Noodsaaklike berging vir tema; opsionele analitika loop slegs as jy aanvaar. "
              : "Essential storage for theme; optional analytics load only if you accept. "}
          </span>
          <AppLink
            href={`${prefix}/legal/cookies`}
            className="link-type font-medium whitespace-nowrap"
          >
            {af ? "Beleid" : "Policy"}
          </AppLink>
        </p>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => writeConsent("accepted")}
            className="btn btn--sm !px-3 !py-1.5 !min-h-[2.25rem] sm:!min-h-[2.75rem] !text-xs"
          >
            {af ? "Aanvaar" : "Accept"}
          </button>
          <button
            type="button"
            onClick={() => writeConsent("declined")}
            className="btn btn--outline btn--sm !px-3 !py-1.5 !min-h-[2.25rem] sm:!min-h-[2.75rem] !text-xs"
          >
            {af ? "Weier" : "Decline"}
          </button>
        </div>
      </div>
    </aside>
  );
}
