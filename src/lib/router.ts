export type Locale = "en" | "af";

export interface ParsedRoute {
  locale: Locale;
  basePath: string;
  fullPath: string;
}

export function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split("?")[0].split("#")[0];
  if (!withoutQuery || withoutQuery === "/") return "/";
  const trimmed = withoutQuery.replace(/\/+$/, "");
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function parseRoute(rawPath: string): ParsedRoute {
  const clean = normalizePath(rawPath);
  if (clean === "/af") {
    return { locale: "af", basePath: "/", fullPath: "/af" };
  }
  if (clean.startsWith("/af/")) {
    const base = normalizePath(clean.slice(3));
    return { locale: "af", basePath: base, fullPath: clean };
  }
  return { locale: "en", basePath: clean, fullPath: clean };
}

export function toLocalePath(path: string, targetLocale: Locale): string {
  const { basePath } = parseRoute(path);
  if (targetLocale === "en") return basePath;
  return basePath === "/" ? "/af" : `/af${basePath}`;
}

export function isSameRoute(currentFullPath: string, targetHref: string): boolean {
  const current = parseRoute(currentFullPath);
  const target = parseRoute(targetHref);
  return current.locale === target.locale && current.basePath === target.basePath;
}
