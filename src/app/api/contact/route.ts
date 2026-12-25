import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { OFFICE_CONTACT } from "../../../data/site";
import {
  CONTACT_LIMITS,
  isSuspiciousSubmissionTiming,
  validateContactForm,
} from "../../../lib/contact";
import {
  buildContactFormEmail,
  sendBrevoSmtpEmail,
} from "../../../lib/email";
import {
  createRateLimiter,
  getClientIp,
  isAllowedOrigin,
} from "../../../lib/requestGuard";
import type { Locale } from "../../../lib/router";

const contactLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
});

function formatContactReferenceId(): string {
  const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `ORYX-CNT-${stamp}-${suffix}`;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden origin." },
      { status: 403 }
    );
  }

  const limit = contactLimiter.check(getClientIp(request));
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again in a few minutes.",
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

  // Silent spam rejection: honeypot filled or unrealistically fast/missing timing token
  const honeypot = typeof data.website === "string" ? data.website.trim() : "";
  if (honeypot.length > 0 || isSuspiciousSubmissionTiming(data.startedAt)) {
    return NextResponse.json({
      ok: true,
      referenceId: formatContactReferenceId(),
    });
  }

  const name =
    typeof data.name === "string"
      ? data.name.trim().slice(0, CONTACT_LIMITS.maxName + 10)
      : "";
  const email =
    typeof data.email === "string"
      ? data.email.trim().slice(0, CONTACT_LIMITS.maxEmail + 10)
      : "";
  const phone =
    typeof data.phone === "string"
      ? data.phone.trim().slice(0, CONTACT_LIMITS.maxPhone + 10)
      : "";
  const subject =
    typeof data.subject === "string"
      ? data.subject.trim().slice(0, CONTACT_LIMITS.maxSubject + 10)
      : "";
  const message =
    typeof data.message === "string"
      ? data.message.trim().slice(0, CONTACT_LIMITS.maxMessage + 50)
      : "";

  const errors = validateContactForm({ name, email, phone, subject, message }, locale);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const referenceId = formatContactReferenceId();
  const officeEmail =
    process.env.ORYX_OFFICE_EMAIL?.trim() || OFFICE_CONTACT.email;

  try {
    await sendBrevoSmtpEmail({
      toEmail: officeEmail,
      toName: "Oryx Polytechnic Institute",
      replyToEmail: email,
      replyToName: name,
      message: buildContactFormEmail({
        name,
        email,
        phone,
        subject,
        message,
        locale,
        referenceId,
      }),
    });

    return NextResponse.json({
      ok: true,
      referenceId,
    });
  } catch {
    console.error(`[api/contact] Brevo SMTP delivery failed (${referenceId}).`);
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "af"
            ? "Kon nie die boodskap tans elektronies stuur nie. Skryf gerus direk na info@oryxinstitute.org of gebruik WhatsApp."
            : "Unable to send your message right now. Please email info@oryxinstitute.org directly or use WhatsApp.",
      },
      { status: 502 }
    );
  }
}
