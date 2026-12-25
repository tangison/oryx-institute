import crypto from "node:crypto";
import nodemailer from "nodemailer";
import { OFFICE_CONTACT } from "../data/site";
import type { FieldOfInterest, ReplyChannel } from "./enquiry";
import type { Locale } from "./router";
import { SITE_ORIGIN } from "./titles";
import { buildUnsubscribeUrl } from "./unsubscribe";

export interface EmailAttachment {
  name: string;
  content: string;
}

export interface DispatchPayload {
  name: string;
  email: string;
  agreed: boolean;
  locale: Locale;
}

export interface EnquiryEmailPayload {
  name: string;
  replyChannel: ReplyChannel;
  contact: string;
  interest: FieldOfInterest;
  message: string;
  locale: Locale;
  referenceId: string;
}

export interface EmailMessageSpec {
  subject: string;
  htmlContent: string;
  textContent: string;
  headers?: Record<string, string>;
}

export interface ContactFormEmailPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  locale: Locale;
  referenceId: string;
}

const INTEREST_COPY: Record<Locale, Record<FieldOfInterest, string>> = {
  en: {
    "market-rd": "Market R&D (Field Research)",
    "not-sure": "General / Scope to Confirm",
  },
  af: {
    "market-rd": "Marknavorsing en Ontwikkeling",
    "not-sure": "Algemeen / Omvang om te bevestig",
  },
};

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim().slice(0, 200);
}

export function formatReferenceId(prefix: "ENQ" | "DSP"): string {
  const stamp = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `ORYX-${prefix}-${stamp}-${suffix}`;
}

function renderEmailShell(options: {
  locale: Locale;
  kicker: string;
  title: string;
  intro: string;
  rows: Array<{ label: string; value: string }>;
  bodyHeading?: string;
  bodyText?: string;
  ctaLabel: string;
  ctaUrl: string;
  closingNote: string;
  unsubscribeUrl?: string | null;
}): string {
  const af = options.locale === "af";
  const safeKicker = escapeHtml(options.kicker);
  const safeTitle = escapeHtml(options.title);
  const safeIntro = escapeHtml(options.intro);
  const safeCtaLabel = escapeHtml(options.ctaLabel);
  const safeCtaUrl = escapeHtml(options.ctaUrl);
  const safeClosing = escapeHtml(options.closingNote);
  const logoUrl = `${SITE_ORIGIN}/brand/icon-192.png`;

  const rowsHtml = options.rows
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #DFD7C8;width:36%;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;color:#64232C;vertical-align:top;">
          ${escapeHtml(row.label)}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #DFD7C8;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:14px;color:#181713;line-height:1.5;vertical-align:top;">
          ${escapeHtml(row.value)}
        </td>
      </tr>`
    )
    .join("");

  const messageBlockHtml = options.bodyText
    ? `
      <div style="margin:22px 0 0;padding:18px 20px;background-color:#F7F3EB;border-radius:8px;">
        ${
          options.bodyHeading
            ? `<p style="margin:0 0 8px;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;color:#64232C;">${escapeHtml(options.bodyHeading)}</p>`
            : ""
        }
        <p style="margin:0;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.65;color:#181713;white-space:pre-line;">${escapeHtml(options.bodyText)}</p>
      </div>`
    : "";

  const statusNote = af
    ? "Oryx Polytechnic Institute. Werk aan NTA-opleidingsverskafferregistrasie; nog nie geregistreer of geakkrediteer nie."
    : "Oryx Polytechnic Institute. Working toward NTA training-provider registration; not yet registered or accredited.";

  return `<!doctype html>
<html lang="${af ? "af" : "en"}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#EFE9DC;color:#181713;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EFE9DC;padding:28px 14px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#FCF9F2;border:1px solid #DDD4C2;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:22px 28px 18px;background-color:#FCF9F2;border-bottom:2px solid #6E2932;">
                <img src="${logoUrl}" width="34" height="34" alt="Oryx Polytechnic Institute" style="display:block;width:34px;height:34px;border:0;border-radius:6px;" />
              </td>
            </tr>

            <tr>
              <td style="padding:28px 28px 24px;">
                <p style="margin:0 0 8px;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;color:#B5533A;">
                  ${safeKicker}
                </p>
                <h1 style="margin:0 0 14px;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:400;line-height:1.22;color:#181713;">
                  ${safeTitle}
                </h1>
                <p style="margin:0 0 22px;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.62;color:#221F1A;">
                  ${safeIntro}
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F7F3EB;border:1px solid #DFD7C8;border-radius:8px;overflow:hidden;">
                  ${rowsHtml}
                </table>

                ${messageBlockHtml}

                <div style="margin:26px 0 20px;">
                  <a href="${safeCtaUrl}" style="display:inline-block;padding:13px 24px;background-color:#181713;color:#FFF8EE;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;border-radius:0;">
                    ${safeCtaLabel}
                  </a>
                </div>

                <p style="margin:0;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:13px;line-height:1.55;color:#45423A;">
                  ${safeClosing}
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:18px 28px;background-color:#161411;color:#FFF8EE;">
                <p style="margin:0 0 6px;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#FFF8EE;">
                  ${escapeHtml(OFFICE_CONTACT.email)} · ${escapeHtml(OFFICE_CONTACT.phoneDisplay)} · <a href="${SITE_ORIGIN}" style="color:#D6B46C;text-decoration:underline;">oryxinstitute.org</a>
                </p>
                <p style="margin:0;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:11px;line-height:1.5;color:rgba(255,248,238,0.72);">
                  ${escapeHtml(statusNote)}
                </p>
                ${
                  options.unsubscribeUrl
                    ? `<p style="margin:8px 0 0;font-family:'Plus Jakarta Sans',Helvetica,Arial,sans-serif;font-size:11px;line-height:1.5;color:rgba(255,248,238,0.78);">
                  <a href="${escapeHtml(options.unsubscribeUrl)}" style="color:#D6B46C;text-decoration:underline;">${
                        af ? "Skryf uit van Instituut-briewe" : "Unsubscribe from Institute Dispatch"
                      }</a>
                </p>`
                    : ""
                }
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildEnquiryOfficeEmail(
  payload: EnquiryEmailPayload
): EmailMessageSpec {
  const interestLabel = INTEREST_COPY[payload.locale][payload.interest];
  const subject = sanitizeHeaderValue(
    `[${payload.referenceId}] New Enquiry: ${interestLabel} — ${payload.name}`
  );

  const htmlContent = renderEmailShell({
    locale: payload.locale,
    kicker: "Office Desk",
    title: `New ${interestLabel} enquiry`,
    intro:
      "A new structured enquiry has been submitted through the Oryx Institute online enquiry desk.",
    rows: [
      { label: "Reference", value: payload.referenceId },
      { label: "Sender", value: payload.name },
      {
        label: "Reply channel",
        value: payload.replyChannel === "email" ? "Email" : "Phone / WhatsApp",
      },
      { label: "Contact", value: payload.contact },
      { label: "Area of interest", value: interestLabel },
      { label: "Language", value: payload.locale === "af" ? "Afrikaans (af-NA)" : "English (en)" },
    ],
    bodyHeading: "Brief & Context",
    bodyText: payload.message.trim() || "No additional written message supplied.",
    ctaLabel: "Open Enquiry Desk",
    ctaUrl: `${SITE_ORIGIN}/apply`,
    closingNote:
      payload.replyChannel === "email"
        ? "Reply directly to this email to respond to the sender."
        : "Reach the sender via the phone number recorded above.",
  });

  const textContent = [
    `ORYX POLYTECHNIC INSTITUTE — OFFICE ENQUIRY (${payload.referenceId})`,
    `Name: ${payload.name}`,
    `Reply via: ${payload.replyChannel}`,
    `Contact: ${payload.contact}`,
    `Area: ${interestLabel}`,
    "",
    payload.message.trim() || "No additional message provided.",
  ].join("\n");

  return { subject, htmlContent, textContent };
}

export function buildEnquiryConfirmationEmail(
  payload: EnquiryEmailPayload
): EmailMessageSpec {
  const af = payload.locale === "af";
  const interestLabel = INTEREST_COPY[payload.locale][payload.interest];
  const subject = sanitizeHeaderValue(
    af
      ? `Oryx Instituut — Navraag ontvang (${payload.referenceId})`
      : `Oryx Institute — Enquiry received (${payload.referenceId})`
  );

  const htmlContent = renderEmailShell({
    locale: payload.locale,
    kicker: af ? "Ontvangserkenning" : "Enquiry Receipt",
    title: af
      ? "Ons het jou navraag ontvang."
      : "We have received your enquiry.",
    intro: af
      ? `Dankie, ${payload.name}. Jou opdrag vir ${interestLabel} is aan die Oryx-kantoor afgelewer.`
      : `Thank you, ${payload.name}. Your brief regarding ${interestLabel} has been delivered to the Oryx office.`,
    rows: [
      { label: af ? "Verwysing" : "Reference", value: payload.referenceId },
      { label: af ? "Onderwerp" : "Area", value: interestLabel },
      { label: af ? "Kontakpad" : "Reply contact", value: payload.contact },
      {
        label: af ? "Kantoorure" : "Office hours",
        value: af
          ? "Ma–Vr 08:00–17:00 CAT (antwoord binne 2 werksdae)"
          : "Mon–Fri 08:00–17:00 CAT (replies within 2 working days)",
      },
    ],
    bodyHeading: af ? "Jou ingediende nota" : "Summary submitted",
    bodyText:
      payload.message.trim() ||
      (af ? "Geen addisionele nota verskaf nie." : "No additional note provided."),
    ctaLabel: af ? "Besoek Oryx Praktyk" : "View Practice Desk",
    ctaUrl: `${SITE_ORIGIN}${af ? "/af/practice" : "/practice"}`,
    closingNote: af
      ? "Jy kan regstreeks op hierdie e-pos antwoord as jy verdere konteks wil byvoeg."
      : "You may reply directly to this email if you need to add further details before our reply.",
  });

  const textContent = af
    ? [
        `Dankie, ${payload.name}.`,
        `Jou navraag (${payload.referenceId}) vir ${interestLabel} is ontvang deur info@oryxinstitute.org.`,
        `Kantoorure: Ma-Vr 08:00-17:00 CAT; antwoorde binne 2 werksdae.`,
      ].join("\n\n")
    : [
        `Thank you, ${payload.name}.`,
        `Your enquiry (${payload.referenceId}) regarding ${interestLabel} has been received by info@oryxinstitute.org.`,
        `Office hours: Mon-Fri 08:00-17:00 CAT; replies within 2 working days.`,
      ].join("\n\n");

  return { subject, htmlContent, textContent };
}

export function buildDispatchOfficeEmail(
  payload: DispatchPayload,
  referenceId: string
): EmailMessageSpec {
  const subject = sanitizeHeaderValue(
    `[${referenceId}] Institute Dispatch Signup — ${payload.email}`
  );

  const htmlContent = renderEmailShell({
    locale: payload.locale,
    kicker: "Institute Dispatch",
    title: "New Research & Register Dispatch Subscriber",
    intro:
      "Someone requested Oryx Polytechnic Institute research notes and public register updates via the website footer.",
    rows: [
      { label: "Reference", value: referenceId },
      { label: "Name", value: payload.name || "Not supplied" },
      { label: "Email", value: payload.email },
      { label: "Privacy Consent", value: "Accepted Privacy Policy" },
      {
        label: "Locale",
        value: payload.locale === "af" ? "Afrikaans (af-NA)" : "English (en)",
      },
    ],
    ctaLabel: "Open Announcements",
    ctaUrl: `${SITE_ORIGIN}/announcements`,
    closingNote: "This contact was also added to your Brevo subscriber directory.",
  });

  const textContent = [
    `Institute Dispatch Signup (${referenceId})`,
    `Name: ${payload.name || "Not supplied"}`,
    `Email: ${payload.email}`,
    `Locale: ${payload.locale}`,
    `Privacy Policy: Accepted`,
  ].join("\n");

  return { subject, htmlContent, textContent };
}

export function buildDispatchConfirmationEmail(
  payload: DispatchPayload,
  referenceId: string,
  options?: { unsubscribeUrl?: string | null }
): EmailMessageSpec {
  const af = payload.locale === "af";
  const greetingName = payload.name || (af ? "leser" : "reader");
  const unsubscribeUrl =
    options?.unsubscribeUrl !== undefined
      ? options.unsubscribeUrl
      : buildUnsubscribeUrl(payload.email);

  const subject = sanitizeHeaderValue(
    af
      ? "Oryx Instituut — Jy is op die Instituut-briewe lys"
      : "Oryx Institute — Subscribed to Institute Dispatch"
  );

  const htmlContent = renderEmailShell({
    locale: payload.locale,
    kicker: af ? "Instituut-briewe" : "Institute Dispatch",
    title: af
      ? "Jy sal gepubliseerde Oryx-notas ontvang."
      : "You are subscribed to Oryx Dispatches.",
    intro: af
      ? `Dankie, ${greetingName}. Ons het ${payload.email} geregistreer vir gepubliseerde navorsingsnotas en amptelike register-aankondigings.`
      : `Thank you, ${greetingName}. We have recorded ${payload.email} to receive published Namibian market research notes and official register updates.`,
    rows: [
      { label: af ? "Verwysing" : "Reference", value: referenceId },
      { label: af ? "E-posadres" : "Email", value: payload.email },
      {
        label: af ? "Frekwensie" : "Cadence",
        value: af
          ? "Slegs amptelike publikasies en registermylpale"
          : "Published research notes and milestone notices only",
      },
    ],
    ctaLabel: af ? "Lees gepubliseerde navorsing" : "Read Published Research",
    ctaUrl: `${SITE_ORIGIN}${af ? "/af/research" : "/research"}`,
    closingNote: af
      ? "Gebruik die uitskryfskakel hieronder of skryf enige tyd aan info@oryxinstitute.org om opdaterings te staak."
      : "Use the unsubscribe link below or write to info@oryxinstitute.org at any time to withdraw your subscription.",
    unsubscribeUrl,
  });

  const unsubLine = unsubscribeUrl
    ? af
      ? `\n\nSkryf uit: ${unsubscribeUrl}`
      : `\n\nUnsubscribe: ${unsubscribeUrl}`
    : `\n\n${af ? "Om uit te skryf, antwoord aan" : "To unsubscribe, email"} ${OFFICE_CONTACT.email}.`;

  const textContent = (
    af
      ? `Dankie, ${greetingName}. Jy sal gepubliseerde navorsingsnotas en aankondigings van Oryx Polytechnic Institute ontvang (${referenceId}).`
      : `Thank you, ${greetingName}. You are subscribed to published research notes and official updates from Oryx Polytechnic Institute (${referenceId}).`
  ) + unsubLine;

  const headers: Record<string, string> | undefined = unsubscribeUrl
    ? {
        "List-Unsubscribe": `<${unsubscribeUrl}>, <mailto:${OFFICE_CONTACT.email}?subject=Unsubscribe>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      }
    : undefined;

  return { subject, htmlContent, textContent, headers };
}

export function buildContactFormEmail(
  payload: ContactFormEmailPayload
): EmailMessageSpec {
  const cleanName = sanitizeHeaderValue(payload.name);
  const cleanEmail = sanitizeHeaderValue(payload.email);
  const cleanPhone = payload.phone ? sanitizeHeaderValue(payload.phone) : "";
  const cleanSubject = sanitizeHeaderValue(payload.subject);
  const heading = "New enquiry from oryxinstitute.org";
  const subject = sanitizeHeaderValue(
    `${heading} — ${cleanSubject} [${payload.referenceId}]`
  );

  const rows: Array<{ label: string; value: string }> = [
    { label: "Reference", value: payload.referenceId },
    { label: "Name", value: cleanName },
    { label: "Email", value: cleanEmail },
    { label: "Phone", value: cleanPhone || "Not provided" },
    { label: "Subject", value: cleanSubject },
    { label: "Language", value: payload.locale === "af" ? "Afrikaans (AF)" : "English (EN)" },
  ];

  const htmlContent = renderEmailShell({
    locale: payload.locale,
    kicker: "Oryx Polytechnic Institute · Contact Form",
    title: heading,
    intro: `A visitor submitted the contact form on oryxinstitute.org. Replying directly to this message will reach ${cleanEmail}.`,
    rows,
    bodyHeading: "Message",
    bodyText: payload.message.trim(),
    ctaLabel: "Reply to visitor",
    ctaUrl: `mailto:${encodeURIComponent(cleanEmail)}?subject=${encodeURIComponent(`Re: ${cleanSubject}`)}`,
    closingNote:
      "Sent securely from oryxinstitute.org via Brevo SMTP (STARTTLS). Store or archive in accordance with the Privacy Policy.",
  });

  const textLines = [
    heading,
    "=".repeat(heading.length),
    "",
    `Reference: ${payload.referenceId}`,
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    `Phone: ${cleanPhone || "Not provided"}`,
    `Subject: ${cleanSubject}`,
    `Language: ${payload.locale.toUpperCase()}`,
    "",
    "Message:",
    payload.message.trim(),
  ];

  return {
    subject,
    htmlContent,
    textContent: textLines.join("\n"),
  };
}

export async function sendBrevoSmtpEmail(params: {
  toEmail: string;
  toName?: string;
  replyToEmail?: string;
  replyToName?: string;
  message: EmailMessageSpec;
}): Promise<{ messageId?: string }> {
  const smtpUser = process.env.BREVO_SMTP_LOGIN?.trim();
  const smtpPass = process.env.BREVO_SMTP_KEY?.trim();

  if (!smtpUser || !smtpPass) {
    throw new Error("Missing server BREVO_SMTP_LOGIN or BREVO_SMTP_KEY configuration.");
  }

  const host = process.env.BREVO_SMTP_HOST?.trim() || "smtp-relay.brevo.com";
  const parsedPort = Number(process.env.BREVO_SMTP_PORT || "587");
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 587;
  const senderEmail =
    process.env.BREVO_SENDER_EMAIL?.trim() ||
    process.env.ORYX_SENDER_EMAIL?.trim() ||
    "noreply@oryxinstitute.org";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const info = await transporter.sendMail({
    from: {
      name: "Oryx Polytechnic Institute",
      address: sanitizeHeaderValue(senderEmail),
    },
    to: params.toName
      ? { name: sanitizeHeaderValue(params.toName), address: sanitizeHeaderValue(params.toEmail) }
      : sanitizeHeaderValue(params.toEmail),
    ...(params.replyToEmail
      ? {
          replyTo: params.replyToName
            ? {
                name: sanitizeHeaderValue(params.replyToName),
                address: sanitizeHeaderValue(params.replyToEmail),
              }
            : sanitizeHeaderValue(params.replyToEmail),
        }
      : {}),
    subject: sanitizeHeaderValue(params.message.subject),
    html: params.message.htmlContent,
    text: params.message.textContent,
    ...(params.message.headers ? { headers: params.message.headers } : {}),
  });

  return { messageId: info.messageId };
}

export async function sendBrevoEmail(params: {
  toEmail: string;
  toName?: string;
  replyToEmail?: string;
  replyToName?: string;
  message: EmailMessageSpec;
}): Promise<{ messageId?: string }> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Missing server BREVO_API_KEY configuration.");
  }

  const senderEmail =
    process.env.ORYX_SENDER_EMAIL?.trim() || "noreply@oryxinstitute.org";

  const body: Record<string, unknown> = {
    sender: {
      name: "Oryx Polytechnic Institute",
      email: senderEmail,
    },
    to: [
      {
        email: params.toEmail,
        ...(params.toName ? { name: params.toName } : {}),
      },
    ],
    subject: params.message.subject,
    htmlContent: params.message.htmlContent,
    textContent: params.message.textContent,
  };

  if (params.replyToEmail) {
    body.replyTo = {
      email: params.replyToEmail,
      ...(params.replyToName ? { name: params.replyToName } : {}),
    };
  }

  if (params.message.headers && Object.keys(params.message.headers).length > 0) {
    body.headers = params.message.headers;
  }

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Brevo email API returned status ${res.status}`);
  }

  return (await res.json().catch(() => ({}))) as { messageId?: string };
}

export async function upsertBrevoContact(payload: {
  email: string;
  name?: string;
  locale: Locale;
  source: string;
}): Promise<void> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return;

  const trimmedName = payload.name?.trim() ?? "";
  const parts = trimmedName.split(/\s+/).filter(Boolean);
  const firstName = parts[0] || "";
  const lastName = parts.slice(1).join(" ");

  await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      email: payload.email,
      updateEnabled: true,
      attributes: {
        ...(firstName ? { FIRSTNAME: firstName } : {}),
        ...(lastName ? { LASTNAME: lastName } : {}),
        LOCALE: payload.locale,
        SOURCE: payload.source,
      },
    }),
  }).catch(() => undefined);
}

export async function blacklistBrevoContact(email: string): Promise<void> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return;

  const res = await fetch(
    `https://api.brevo.com/v3/contacts/${encodeURIComponent(email.trim().toLowerCase())}`,
    {
      method: "PUT",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({ emailBlacklisted: true }),
    }
  );

  // Treat 404 (not in directory) as already unsubscribed
  if (!res.ok && res.status !== 404) {
    throw new Error(`Brevo contact update returned status ${res.status}`);
  }
}
