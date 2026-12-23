"use client";

import { useSyncExternalStore } from "react";
import { Analytics } from "@vercel/analytics/next";
import { readConsent, subscribeConsent } from "../lib/consent";

export function ConsentAnalytics() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => null
  );

  if (consent !== "accepted") {
    return null;
  }

  return <Analytics />;
}
