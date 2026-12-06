"use client";

export type ConsentDecision = "accepted" | "declined" | null;

export const CONSENT_STORAGE_KEY = "oryx-cookie-consent";
const CONSENT_EVENT = "oryx-consent-change";

export function readConsent(): ConsentDecision {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "accepted" || val === "declined") return val;
    return null;
  } catch {
    return null;
  }
}

export function writeConsent(decision: "accepted" | "declined" | null): void {
  if (typeof window === "undefined") return;
  try {
    if (decision === null) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, decision);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
}

export function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
