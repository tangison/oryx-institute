import { NextResponse } from "next/server";
import { blacklistBrevoContact } from "../../../lib/email";
import { createRateLimiter, getClientIp } from "../../../lib/requestGuard";
import { verifyUnsubscribeToken } from "../../../lib/unsubscribe";

const unsubscribeLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 20,
});

function renderStatusHtml(options: {
  title: string;
  body: string;
  showConfirmForm?: boolean;
  token?: string;
}): string {
  const formHtml =
    options.showConfirmForm && options.token
      ? `<form method="POST" action="/api/unsubscribe?token=${encodeURIComponent(
          options.token
        )}" style="margin-top:20px;">
           <button type="submit" style="padding:12px 22px;background:#11100f;color:#fbfaf8;border:0;font:600 14px/1.2 'Plus Jakarta Sans',Helvetica,Arial,sans-serif;cursor:pointer;">Confirm unsubscribe</button>
         </form>`
      : `<p style="margin-top:20px;"><a href="/" style="color:#750014;font-weight:600;text-decoration:underline;">Return to oryxinstitute.org</a></p>`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="robots" content="noindex,nofollow" />
    <title>${options.title} | Oryx Institute</title>
  </head>
  <body style="margin:0;padding:32px 16px;background:#f7f6f3;color:#11100f;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;line-height:1.6;">
    <main style="max-width:520px;margin:48px auto;padding:32px;background:#fbfaf8;border:1px solid #d9d5cc;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#750014;">Oryx Institute Dispatch</p>
      <h1 style="margin:0 0 12px;font-family:Georgia,serif;font-weight:400;font-size:28px;line-height:1.2;">${options.title}</h1>
      <p style="margin:0;font-size:15px;color:#221f1a;">${options.body}</p>
      ${formHtml}
    </main>
  </body>
</html>`;
}

function htmlResponse(html: string, status = 200) {
  return new NextResponse(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";
  const email = verifyUnsubscribeToken(token);

  if (!email) {
    return htmlResponse(
      renderStatusHtml({
        title: "Invalid unsubscribe link",
        body: "This unsubscribe link could not be verified. Write to info@oryxinstitute.org and we will remove your address promptly.",
      }),
      400
    );
  }

  return htmlResponse(
    renderStatusHtml({
      title: "Unsubscribe from updates",
      body: "Click below to stop future Institute Dispatch emails from Oryx Polytechnic Institute.",
      showConfirmForm: true,
      token,
    }),
    200
  );
}

export async function POST(request: Request) {
  const limit = unsubscribeLimiter.check(getClientIp(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "retry-after": String(limit.retryAfterSeconds) } }
    );
  }

  const url = new URL(request.url);
  const token = url.searchParams.get("token")?.trim() ?? "";
  const email = verifyUnsubscribeToken(token);

  if (!email) {
    return htmlResponse(
      renderStatusHtml({
        title: "Invalid unsubscribe link",
        body: "This unsubscribe link could not be verified. Write to info@oryxinstitute.org and we will remove your address promptly.",
      }),
      400
    );
  }

  try {
    await blacklistBrevoContact(email);
    const accept = request.headers.get("accept") ?? "";
    if (accept.includes("application/json")) {
      return NextResponse.json({ ok: true });
    }
    return htmlResponse(
      renderStatusHtml({
        title: "You are unsubscribed",
        body: "Your email preference has been updated. You will no longer receive Institute Dispatch updates from Oryx Polytechnic Institute.",
      }),
      200
    );
  } catch {
    console.error("[api/unsubscribe] Provider update failed.");
    return htmlResponse(
      renderStatusHtml({
        title: "Could not complete automatically",
        body: "Please email info@oryxinstitute.org to confirm removal from the Institute Dispatch list.",
      }),
      502
    );
  }
}
