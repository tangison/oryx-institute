import { NextResponse } from "next/server";
import { OFFICE_CONTACT } from "../../../data/site";
import {
  buildDispatchConfirmationEmail,
  buildDispatchOfficeEmail,
  formatReferenceId,
  sendBrevoEmail,
  upsertBrevoContact,
} from "../../../lib/email";
import {
  createRateLimiter,
  getClientIp,
  isAllowedOrigin,
  STRICT_EMAIL_RE,
} from "../../../lib/requestGuard";
import type { Locale } from "../../../lib/router";

const dispatchLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
});

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403 }
    );
  }

  const limit = dispatchLimiter.check(getClientIp(request));
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many subscription requests. Please try again later.",
      },
      {
        status: 429,
        headers: { "retry-after": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const locale: Locale = data.locale === "af" ? "af" : "en";

  // Silent honeypot rejection for automated spam bots
  const honeypot = typeof data.website === "string" ? data.website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json({
      ok: true,
      referenceId: formatReferenceId("DSP"),
    });
  }

  const name = typeof data.name === "string" ? data.name.trim().slice(0, 120) : "";
  const email = typeof data.email === "string" ? data.email.trim().slice(0, 160) : "";
  const agreed = data.agreed === true;

  if (!STRICT_EMAIL_RE.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "af"
            ? "Voer asseblief 'n geldige e-posadres in."
            : "Please enter a valid email address.",
      },
      { status: 400 }
    );
  }

  if (!agreed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "af"
            ? "Aanvaar asseblief die privaatheidsbeleid om voort te gaan."
            : "Please confirm you accept the Privacy Policy.",
      },
      { status: 400 }
    );
  }

  const referenceId = formatReferenceId("DSP");
  const officeEmail =
    process.env.ORYX_OFFICE_EMAIL?.trim() || OFFICE_CONTACT.email;
  const payload = { name, email, agreed: true, locale };

  try {
    await upsertBrevoContact({
      email,
      name,
      locale,
      source: "footer_dispatch",
    });

    await Promise.all([
      sendBrevoEmail({
        toEmail: officeEmail,
        toName: "Oryx Polytechnic Institute",
        replyToEmail: email,
        replyToName: name || undefined,
        message: buildDispatchOfficeEmail(payload, referenceId),
      }),
      sendBrevoEmail({
        toEmail: email,
        toName: name || undefined,
        replyToEmail: officeEmail,
        replyToName: "Oryx Polytechnic Institute",
        message: buildDispatchConfirmationEmail(payload, referenceId),
      }),
    ]);

    return NextResponse.json({
      ok: true,
      referenceId,
    });
  } catch {
    console.error(`[api/dispatch] Email delivery failed (${referenceId}).`);
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "af"
            ? "Kon nie die intekening tans aflewer nie. Skryf gerus aan info@oryxinstitute.org."
            : "Could not deliver subscription right now. Please write directly to info@oryxinstitute.org.",
      },
      { status: 502 }
    );
  }
}
