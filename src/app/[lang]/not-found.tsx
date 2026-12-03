"use client";

import { usePathname } from "next/navigation";
import { ErrorScreen } from "@/components/site/error-screen";

/** The localized 404, rendered inside the chromeless [lang] layout:
 * wordmark, shield, the brief's copy, one-line footer. */
export default function LangNotFound() {
  const pathname = usePathname() ?? "/";
  const lang = /^\/af(?=\/|$)/.test(pathname) ? "af" : "en";
  return <ErrorScreen status={404} lang={lang} />;
}
