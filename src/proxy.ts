import { NextRequest, NextResponse } from "next/server";

/**
 * The edge proxy does three jobs, in order.
 *
 * 1. Locale routing, next-intl style, without the library. English is
 *    the default and keeps the clean URLs the site launched with: the
 *    proxy rewrites /practice to /en/practice internally, so no
 *    existing link, sitemap entry or search result ever breaks.
 *    Afrikaans lives at /af/... physically; anything that already
 *    carries a language prefix passes straight through.
 * 2. The /md shelf remains available as a clean-markdown representation
 *    for agents and readers, but it is noindex and never advertised as
 *    an alternate of an indexable HTML page.
 * 3. Every Vercel deployment hostname redirects permanently to the
 *    canonical public domain. This prevents a deployment alias from
 *    becoming a competing public copy in search results.
 * 4. The preview guard. Production hosts serve indexable pages; every
 *    other deployment or preview host is marked noindex so it cannot
 *    leak into search results. When the production domain changes, set
 *    the PRODUCTION_HOST environment variable.
 */

const LANGS = ["en", "af"];
const CANONICAL_ORIGIN = "https://www.oryxinstitute.org";

const DEFAULT_PRODUCTION_HOSTS = [
  "oryxinstitute.org",
  "www.oryxinstitute.org",
  "localhost",
  "127.0.0.1",
];

export default function proxy(request: NextRequest) {
  /* Locale layer first. Static assets, metadata routes and anything
     with a file extension bypass this via the matcher below. */
  const { pathname } = request.nextUrl;
  const host = (request.headers.get("host") ?? "").replace(/:\d+$/, "");

  /* A deployment alias must never be a second public copy of the site.
     Preserve both path and query, then let the canonical host handle any
     legacy path redirect in the next request. */
  if (host.endsWith(".vercel.app")) {
    const target = new URL(pathname, CANONICAL_ORIGIN);
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }

  /* Public paths are lowercase. Preserve the initially published
     capitalized founder URL as a permanent redirect, including its
     locale prefix and query string, so visitors and crawlers reach the
     one canonical profile route. */
  if (pathname === "/Tangi" || pathname === "/af/Tangi") {
    const target = new URL(pathname.replace("Tangi", "tangi"), request.nextUrl.origin);
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }

  const first = pathname.split("/")[1];

  /* The resource library was discontinued. Keep old public document
     URLs decisively gone rather than redirecting visitors into unrelated
     material or preserving a public archive. */
  const retiredSurface = /^\/(?:af\/)?(?:resources(?:\/|$)|about\/staff(?:\/|$)|practice\/safety-officer-course(?:\/|$)|apply\/[^/]+(?:\/|$))/.test(pathname);
  if (retiredSurface) {
    return new NextResponse(null, {
      status: 410,
      headers: {
        "Content-Language": first === "af" ? "af-NA" : "en",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  /* Chinese is no longer a published language surface. Preserve legacy
     inbound links by redirecting them to their English equivalents. */
  if (first === "zh") {
    const target = new URL(
      pathname.replace(/^\/zh(?=\/|$)/, "") || "/",
      request.nextUrl.origin
    );
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }

  const markdownShelf = first === "md";
  const needsRewrite = !LANGS.includes(first) && !markdownShelf;

  const configured = process.env.PRODUCTION_HOST;
  const hosts = configured
    ? [configured, `www.${configured}`, "localhost"]
    : DEFAULT_PRODUCTION_HOSTS;

  const isProduction = hosts.includes(host);

  /* The rewrite carries the query string with it: deep links into
     /apply must survive the locale hop, or the server never sees
     which offer the visitor arrived on. */
  const target = `/en${pathname === "/" ? "" : pathname}`;
  const rewritten = new URL(target, request.nextUrl.origin);
  rewritten.search = request.nextUrl.search;

  /* The locale hint rides the internal request headers: the
     not-found boundary cannot read route params, so this is how a
     Afrikaans 404 knows to render in Afrikaans. */
  const reqHeaders = new Headers(request.headers);
  reqHeaders.set("x-oryx-lang", needsRewrite ? "en" : first);
  /* The site layout uses the public path for a server-rendered
     BreadcrumbList. Never expose the internal /en rewrite path in a
     canonical URL or structured-data item. */
  reqHeaders.set("x-oryx-path", pathname);

  const response = needsRewrite
    ? NextResponse.rewrite(rewritten, { request: { headers: reqHeaders } })
    : NextResponse.next({ request: { headers: reqHeaders } });

  response.headers.set(
    "Content-Language",
    first === "af" ? "af-NA" : "en"
  );

  if (!isProduction) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  } else if (markdownShelf) {
    /* The markdown shelf makes pages easier for agents to read, but it
       is not a second search corpus. The canonical HTML remains the
       indexable representation. */
    response.headers.set("X-Robots-Tag", "noindex, follow");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images/|icon.png|apple-icon.png|api|feed.xml|feed.json|.*\\..*).*)",
  ],
};
