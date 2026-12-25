import { isValidPhoneNumber } from "./enquiry";
import { STRICT_EMAIL_RE } from "./requestGuard";
import type { Locale } from "./router";

export interface ContactFormInput {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export const CONTACT_LIMITS = {
  maxName: 120,
  maxEmail: 160,
  maxPhone: 32,
  maxSubject: 140,
  minMessage: 10,
  maxMessage: 2500,
  minSubmitElapsedMs: 1500,
  maxSubmitElapsedMs: 24 * 60 * 60 * 1000,
} as const;

export function validateContactForm(
  input: ContactFormInput,
  locale: Locale
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const af = locale === "af";

  const name = input.name.trim();
  const email = input.email.trim();
  const phone = (input.phone ?? "").trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = af
      ? "Vul asseblief jou naam in."
      : "Please enter your name.";
  } else if (name.length > CONTACT_LIMITS.maxName) {
    errors.name = af
      ? `Hou jou naam onder ${CONTACT_LIMITS.maxName} karakters.`
      : `Please keep your name under ${CONTACT_LIMITS.maxName} characters.`;
  }

  if (!STRICT_EMAIL_RE.test(email) || email.length > CONTACT_LIMITS.maxEmail) {
    errors.email = af
      ? "Vul asseblief 'n geldige e-posadres in."
      : "Please enter a valid email address.";
  }

  if (phone.length > 0 && !isValidPhoneNumber(phone)) {
    errors.phone = af
      ? "Vul 'n geldige telefoonnommer in of laat die veld leeg."
      : "Enter a valid phone number or leave this field blank.";
  }

  if (subject.length < 3) {
    errors.subject = af
      ? "Voeg asseblief 'n kort onderwerp by."
      : "Please enter a short subject.";
  } else if (subject.length > CONTACT_LIMITS.maxSubject) {
    errors.subject = af
      ? `Hou die onderwerp onder ${CONTACT_LIMITS.maxSubject} karakters.`
      : `Please keep the subject under ${CONTACT_LIMITS.maxSubject} characters.`;
  }

  if (message.length < CONTACT_LIMITS.minMessage) {
    errors.message = af
      ? `Skryf asseblief minstens ${CONTACT_LIMITS.minMessage} karakters.`
      : `Please write at least ${CONTACT_LIMITS.minMessage} characters.`;
  } else if (message.length > CONTACT_LIMITS.maxMessage) {
    errors.message = af
      ? `Hou die boodskap onder ${CONTACT_LIMITS.maxMessage} karakters.`
      : `Please keep the message under ${CONTACT_LIMITS.maxMessage} characters.`;
  }

  return errors;
}

/**
 * Checks whether a form submission arrived unrealistically fast (likely automated spam).
 * Missing/invalid timestamps are treated as suspicious on real browser forms.
 */
export function isSuspiciousSubmissionTiming(
  startedAt: unknown,
  nowMs: number = Date.now()
): boolean {
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) {
    return true;
  }
  const elapsed = nowMs - startedAt;
  return (
    elapsed < CONTACT_LIMITS.minSubmitElapsedMs ||
    elapsed > CONTACT_LIMITS.maxSubmitElapsedMs
  );
}
