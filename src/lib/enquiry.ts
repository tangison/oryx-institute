import type { Locale } from "./router";
import { STRICT_EMAIL_RE } from "./requestGuard";

export type ReplyChannel = "email" | "phone";
export type FieldOfInterest = "owners-desk" | "market-rd" | "not-sure";

export interface EnquiryInput {
  name: string;
  replyChannel: ReplyChannel;
  contact: string;
  interest: FieldOfInterest;
  message: string;
  consentAccepted?: boolean;
}

export interface EnquiryErrors {
  name?: string;
  contact?: string;
  message?: string;
  consent?: string;
}

export const MAX_MESSAGE_LENGTH = 1200;

const EMAIL_RE = STRICT_EMAIL_RE;
const PHONE_RE = /^[+\d][\d\s().-]{7,20}$/;

const INTEREST_LABELS: Record<Locale, Record<FieldOfInterest, string>> = {
  en: {
    "owners-desk": "Owner's Desk",
    "market-rd": "Market R&D",
    "not-sure": "Not sure yet",
  },
  af: {
    "owners-desk": "Die Eienaar se Lessenaars",
    "market-rd": "Marknavorsing en ontwikkeling",
    "not-sure": "Nog nie seker nie",
  },
};

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!PHONE_RE.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export function validateEnquiry(input: EnquiryInput, locale: Locale): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  const contact = input.contact.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name =
      locale === "af"
        ? "Vul asseblief jou volle naam in."
        : "Please enter your full name.";
  }

  if (input.replyChannel === "email") {
    if (!EMAIL_RE.test(contact)) {
      errors.contact =
        locale === "af"
          ? "Vul asseblief 'n geldige e-posadres in."
          : "Please enter a valid email address.";
    }
  } else {
    if (!isValidPhoneNumber(contact)) {
      errors.contact =
        locale === "af"
          ? "Vul asseblief 'n geldige telefoonnommer met minstens 8 syfers in."
          : "Please enter a valid phone number with at least 8 digits.";
    }
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message =
      locale === "af"
        ? `Hou die boodskap onder ${MAX_MESSAGE_LENGTH} karakters.`
        : `Please keep the message under ${MAX_MESSAGE_LENGTH} characters.`;
  }

  if (input.consentAccepted === false) {
    errors.consent =
      locale === "af"
        ? "Bevestig asseblief dat jy die privaatheidsbeleid gelees het."
        : "Please confirm you have read the Privacy Policy.";
  }

  return errors;
}

export function buildEnquiryMailto(
  input: EnquiryInput,
  locale: Locale
): { href: string; subject: string; body: string } {
  const interestLabel = INTEREST_LABELS[locale][input.interest];
  const subject =
    locale === "af"
      ? `Oryx Navraag: ${interestLabel} - ${input.name.trim()}`
      : `Oryx Enquiry: ${interestLabel} - ${input.name.trim()}`;

  const lines =
    locale === "af"
      ? [
          `Naam: ${input.name.trim()}`,
          `Antwoord per: ${input.replyChannel === "email" ? "E-pos" : "Telefoon"}`,
          `Kontak: ${input.contact.trim()}`,
          `Belangstellingsveld: ${interestLabel}`,
          "",
          input.message.trim() || "Geen boodskap bygevoeg nie.",
        ]
      : [
          `Name: ${input.name.trim()}`,
          `Preferred reply: ${input.replyChannel === "email" ? "Email" : "Phone"}`,
          `Contact: ${input.contact.trim()}`,
          `Field of interest: ${interestLabel}`,
          "",
          input.message.trim() || "No additional message provided.",
        ];

  const body = lines.join("\n");
  const href = `mailto:info@oryxinstitute.org?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return { href, subject, body };
}
