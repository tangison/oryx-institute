import { NextResponse } from "next/server";
import { OFFICE_CONTACT } from "../../../data/site";
import {
  buildEnquiryConfirmationEmail,
  buildEnquiryOfficeEmail,
  formatReferenceId,
  sendBrevoEmail,
  upsertBrevoContact,
} from "../../../lib/email";
import {
  validateEnquiry,
  type FieldOfInterest,
  type ReplyChannel,
} from "../../../lib/enquiry";
import type { Locale } from "../../../lib/router";

function parseReplyChannel(value: unknown): ReplyChannel {
  return value === "phone" ? "phone" : "email";
}

function parseInterest(value: unknown): FieldOfInterest {
  if (value === "owners-desk" || value === "market-rd" || value === "not-sure") {
    return value;
  }
  return "owners-desk";
}

export async function POST(request: Request) {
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
  const name = typeof data.name === "string" ? data.name.trim().slice(0, 120) : "";
  const replyChannel = parseReplyChannel(data.replyChannel);
  const contact =
    typeof data.contact === "string" ? data.contact.trim().slice(0, 160) : "";
  const interest = parseInterest(data.interest);
  const message =
    typeof data.message === "string" ? data.message.trim().slice(0, 1500) : "";

  const errors = validateEnquiry(
    { name, replyChannel, contact, interest, message },
    locale
  );

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, errors },
      { status: 400 }
    );
  }

  const referenceId = formatReferenceId("ENQ");
  const officeEmail =
    process.env.ORYX_OFFICE_EMAIL?.trim() || OFFICE_CONTACT.email;
  const payload = {
    name,
    replyChannel,
    contact,
    interest,
    message,
    locale,
    referenceId,
  };

  try {
    const tasks: Promise<unknown>[] = [
      sendBrevoEmail({
        toEmail: officeEmail,
        toName: "Oryx Polytechnic Institute",
        replyToEmail: replyChannel === "email" ? contact : undefined,
        replyToName: name,
        message: buildEnquiryOfficeEmail(payload),
      }),
    ];

    if (replyChannel === "email") {
      tasks.push(
        upsertBrevoContact({
          email: contact,
          name,
          locale,
          source: `apply_${interest}`,
        })
      );
      tasks.push(
        sendBrevoEmail({
          toEmail: contact,
          toName: name,
          replyToEmail: officeEmail,
          replyToName: "Oryx Polytechnic Institute",
          message: buildEnquiryConfirmationEmail(payload),
        })
      );
    }

    await Promise.all(tasks);

    return NextResponse.json({
      ok: true,
      referenceId,
    });
  } catch (err) {
    console.error("[api/enquiry] Brevo delivery error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          locale === "af"
            ? "Kon nie die navraag elektronies aflewer nie. Gebruik gerus die e-poskonsep of WhatsApp hieronder."
            : "Unable to send electronically right now. You can use the mail client or WhatsApp buttons below.",
      },
      { status: 502 }
    );
  }
}
