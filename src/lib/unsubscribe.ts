import crypto from "node:crypto";
import { SITE_ORIGIN } from "./titles";

const TOKEN_SEPARATOR = ".";

function getUnsubscribeSecret(): string | null {
  const secret =
    process.env.UNSUBSCRIBE_SECRET?.trim() ||
    process.env.BREVO_API_KEY?.trim() ||
    "";
  return secret.length >= 16 ? secret : null;
}

function signEmail(emailNormalized: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(`oryx-unsub:${emailNormalized}`)
    .digest("base64url");
}

export function createUnsubscribeToken(
  email: string,
  secretOverride?: string
): string | null {
  const secret = secretOverride ?? getUnsubscribeSecret();
  if (!secret) return null;
  const normalized = email.trim().toLowerCase();
  if (!normalized) return null;
  const encodedEmail = Buffer.from(normalized, "utf8").toString("base64url");
  const signature = signEmail(normalized, secret);
  return `${encodedEmail}${TOKEN_SEPARATOR}${signature}`;
}

export function verifyUnsubscribeToken(
  token: string,
  secretOverride?: string
): string | null {
  const secret = secretOverride ?? getUnsubscribeSecret();
  if (!secret || !token) return null;
  const parts = token.split(TOKEN_SEPARATOR);
  if (parts.length !== 2) return null;

  const [encodedEmail, providedSig] = parts;
  if (!encodedEmail || !providedSig) return null;

  let email: string;
  try {
    email = Buffer.from(encodedEmail, "base64url").toString("utf8").trim().toLowerCase();
  } catch {
    return null;
  }

  if (!email || !email.includes("@")) return null;

  const expectedSig = signEmail(email, secret);
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  const providedBuf = Buffer.from(providedSig, "utf8");
  if (expectedBuf.length !== providedBuf.length) return null;
  if (!crypto.timingSafeEqual(expectedBuf, providedBuf)) return null;

  return email;
}

export function buildUnsubscribeUrl(
  email: string,
  secretOverride?: string
): string | null {
  const token = createUnsubscribeToken(email, secretOverride);
  if (!token) return null;
  return `${SITE_ORIGIN}/api/unsubscribe?token=${encodeURIComponent(token)}`;
}
