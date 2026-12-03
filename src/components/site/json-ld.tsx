"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";
import { breadcrumbGraph } from "@/lib/structured-data";

type JsonLdProps = {
  data: Record<string, unknown> | null;
};

/** A single safe renderer for structured data. Keeping serialization in
 * one place makes every schema block server-rendered and inspectable. */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Emits BreadcrumbList JSON-LD from the static route pathname without
 * reading request headers(), preserving static generation across all
 * routes.
 */
export function BreadcrumbJsonLd({ lang, path }: { lang: Lang; path?: string }) {
  const pathname = usePathname();
  const resolvedPath = path ?? pathname ?? "/";
  const data = breadcrumbGraph(lang, resolvedPath);
  return <JsonLd data={data} />;
}
