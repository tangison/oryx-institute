/**
 * Shared server-side request validation, origin checks, and in-memory
 * sliding-window rate limiting for public form API routes.
 */

export const STRICT_EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

interface RateEntry {
  timestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export interface RateLimiter {
  check: (key: string, now?: number) => RateLimitResult;
  reset: () => void;
}

export function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  maxKeys?: number;
}): RateLimiter {
  const { windowMs, maxRequests, maxKeys = 5000 } = options;
  const store = new Map<string, RateEntry>();

  function pruneOldestIfFull(now: number) {
    if (store.size < maxKeys) return;
    const cutoff = now - windowMs;
    for (const [k, v] of store.entries()) {
      const kept = v.timestamps.filter((t) => t > cutoff);
      if (kept.length === 0) {
        store.delete(k);
      } else {
        v.timestamps = kept;
      }
    }
    if (store.size >= maxKeys) {
      const firstKey = store.keys().next().value;
      if (firstKey !== undefined) {
        store.delete(firstKey);
      }
    }
  }

  return {
    check(key: string, now = Date.now()): RateLimitResult {
      const safeKey = key.trim() || "unknown";
      const cutoff = now - windowMs;
      let entry = store.get(safeKey);
      if (!entry) {
        pruneOldestIfFull(now);
        entry = { timestamps: [] };
        store.set(safeKey, entry);
      }

      entry.timestamps = entry.timestamps.filter((t) => t > cutoff);
      if (entry.timestamps.length >= maxRequests) {
        const oldest = entry.timestamps[0];
        const retryAfterMs = Math.max(1000, oldest + windowMs - now);
        return {
          allowed: false,
          retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
        };
      }

      entry.timestamps.push(now);
      return { allowed: true, retryAfterSeconds: 0 };
    },
    reset() {
      store.clear();
    },
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "local";
}

function normalizeHost(raw: string): string {
  return raw.split(",")[0]?.trim().toLowerCase() ?? "";
}

export function isAllowedOrigin(
  request: Request,
  extraAllowedOrigins: string[] = []
): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    // Allow non-browser server-to-server calls without an Origin header only if
    // Sec-Fetch-Site is absent or same-origin.
    const fetchSite = request.headers.get("sec-fetch-site");
    return !fetchSite || fetchSite === "same-origin" || fetchSite === "none";
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return false;
  }

  if (parsedOrigin.protocol !== "https:" && parsedOrigin.protocol !== "http:") {
    return false;
  }

  const originHost = parsedOrigin.host.toLowerCase();
  const forwardedHost = normalizeHost(
    request.headers.get("x-forwarded-host") ?? ""
  );
  const host = normalizeHost(request.headers.get("host") ?? "");

  if (
    (forwardedHost && originHost === forwardedHost) ||
    (host && originHost === host)
  ) {
    return true;
  }

  const allowed = new Set(
    [
      "https://www.oryxinstitute.org",
      "https://oryxinstitute.org",
      ...extraAllowedOrigins,
    ].map((item) => item.trim().toLowerCase().replace(/\/+$/, ""))
  );

  return allowed.has(parsedOrigin.origin.toLowerCase());
}
