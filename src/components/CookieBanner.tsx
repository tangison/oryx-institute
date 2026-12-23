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
      className="cookie-banner-wrap fixed bottom-2.5 left-2.5 right-2.5 sm:left-[clamp(0.85rem,2.5vw,1.75rem)] sm:right-auto sm:bottom-[max(1rem,env(safe-area-inset-bottom))] sm:w-[min(22rem,calc(100vw-19rem))] z-[76]"
    >
      <div className="liquid-glass p-2.5 sm:p-3.5 flex flex-col gap-2">
        <p className="text-xs sm:text-[0.8125rem] text-[var(--ink)] leading-snug">
          {af
            ? "Noodsaaklike berging vir tema; opsionele analitika loop slegs as jy aanvaar. "
            : "Essential storage for theme; optional analytics load only if you accept. "}
          <AppLink
            href={`${prefix}/legal/cookies`}
            className="link-type font-medium"
          >
            {af ? "Koekiebeleid" : "Cookie policy"}
          </AppLink>
          .
        </p>

        <div className="flex items-center gap-2">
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
