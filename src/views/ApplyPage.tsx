"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { PageHead } from "../components/PageHead";
import { SafeImage } from "../components/SafeImage";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT } from "../data/site";
import { trackEvent } from "../lib/analytics";
import {
  buildEnquiryMailto,
  MAX_MESSAGE_LENGTH,
  validateEnquiry,
  type EnquiryErrors,
  type FieldOfInterest,
  type ReplyChannel,
} from "../lib/enquiry";
import { copyToClipboard } from "../lib/clipboard";
import { ScrollTrigger } from "../lib/gsap";
import { STORY_MEDIA } from "../lib/media";

const APPLY_DRAFT_STORAGE_KEY = "oryx-apply-draft-v1";

function parseInterestParam(raw: string | null): FieldOfInterest | null {
  if (raw === "owners-desk" || raw === "market-rd" || raw === "not-sure") {
    return raw;
  }
  return null;
}

function InterestQuerySync({
  onSelect,
}: {
  onSelect: (value: FieldOfInterest) => void;
}) {
  const searchParams = useSearchParams();
  const raw = searchParams ? searchParams.get("interest") : null;
  useEffect(() => {
    const matched = parseInterestParam(raw);
    if (matched) onSelect(matched);
  }, [raw, onSelect]);
  return null;
}

export function ApplyPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  const [name, setName] = useState("");
  const [replyChannel, setReplyChannel] = useState<ReplyChannel>("email");
  const [contact, setContact] = useState("");
  const [interest, setInterest] = useState<FieldOfInterest>("owners-desk");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [storageReady, setStorageReady] = useState(false);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draft, setDraft] = useState<{
    href: string;
    subject: string;
    body: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const emailCopyTimerRef = useRef<number | null>(null);
  const draftCopyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const rawSaved = window.sessionStorage.getItem(APPLY_DRAFT_STORAGE_KEY);
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved) as Partial<{
          name: string;
          replyChannel: ReplyChannel;
          contact: string;
          interest: FieldOfInterest;
          message: string;
        }>;
        if (typeof parsed.name === "string") setName(parsed.name);
        if (parsed.replyChannel === "email" || parsed.replyChannel === "phone") {
          setReplyChannel(parsed.replyChannel);
        }
        if (typeof parsed.contact === "string") setContact(parsed.contact);
        const paramInterest = parseInterestParam(
          new URLSearchParams(window.location.search).get("interest")
        );
        if (!paramInterest && parseInterestParam(parsed.interest ?? null)) {
          setInterest(parsed.interest as FieldOfInterest);
        }
        if (typeof parsed.message === "string") setMessage(parsed.message);
      }
    } catch {
      // Ignore storage restrictions
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      if (!name && !contact && !message && replyChannel === "email" && interest === "owners-desk") {
        window.sessionStorage.removeItem(APPLY_DRAFT_STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(
          APPLY_DRAFT_STORAGE_KEY,
          JSON.stringify({ name, replyChannel, contact, interest, message })
        );
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [storageReady, name, replyChannel, contact, interest, message]);

  useEffect(() => {
    return () => {
      if (emailCopyTimerRef.current !== null) {
        window.clearTimeout(emailCopyTimerRef.current);
      }
      if (draftCopyTimerRef.current !== null) {
        window.clearTimeout(draftCopyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [draft]);

  const handleCopyEmail = () => {
    void copyToClipboard(OFFICE_CONTACT.email).then((ok) => {
      if (!ok) return;
      setCopiedEmail(true);
      if (emailCopyTimerRef.current !== null) {
        window.clearTimeout(emailCopyTimerRef.current);
      }
      emailCopyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        emailCopyTimerRef.current = null;
      }, 2000);
    });
  };

  const handleCopyDraft = () => {
    if (!draft) return;
    const text = `To: ${OFFICE_CONTACT.email}\nSubject: ${draft.subject}\n\n${draft.body}`;
    void copyToClipboard(text).then((ok) => {
      if (!ok) return;
      trackEvent("copy_draft", { locale });
      setCopiedDraft(true);
      if (draftCopyTimerRef.current !== null) {
        window.clearTimeout(draftCopyTimerRef.current);
      }
      draftCopyTimerRef.current = window.setTimeout(() => {
        setCopiedDraft(false);
        draftCopyTimerRef.current = null;
      }, 2000);
    });
  };

  const handleReset = () => {
    setName("");
    setReplyChannel("email");
    setContact("");
    const currentParam =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("interest")
        : null;
    setInterest(parseInterestParam(currentParam) ?? "owners-desk");
    setMessage("");
    setConsentAccepted(false);
    setWebsite("");
    setErrors({});
    setSubmitError(null);
    setSubmittedRef(null);
    setDraft(null);
    try {
      window.sessionStorage.removeItem(APPLY_DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const input = { name, replyChannel, contact, interest, message, consentAccepted };
    const nextErrors = validateEnquiry(input, locale);
    setErrors(nextErrors);
    setSubmitError(null);
    setSubmittedRef(null);

    if (Object.keys(nextErrors).length > 0) {
      setDraft(null);
      const firstId = nextErrors.name
        ? "apply-name"
        : nextErrors.contact
        ? "apply-contact"
        : nextErrors.message
        ? "apply-message"
        : "apply-consent";
      requestAnimationFrame(() => {
        document.getElementById(firstId)?.focus();
      });
      return;
    }

    setIsSubmitting(true);
    const preparedDraft = buildEnquiryMailto(input, locale);
    setDraft(preparedDraft);
    trackEvent("apply_enquiry_submit", { interest, replyChannel, locale });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...input, website, locale }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        errors?: EnquiryErrors;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setSubmitError(
          json.error ||
            (af
              ? "Kon nie die navraag elektronies aflewer nie. Gebruik gerus die e-poskonsep of WhatsApp hieronder."
              : "Could not deliver electronically right now. You can use the mail client or WhatsApp buttons below.")
        );
        return;
      }

      setSubmittedRef(json.referenceId ?? "SENT");
      try {
        window.sessionStorage.removeItem(APPLY_DRAFT_STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
    } catch {
      setSubmitError(
        af
          ? "Netwerkfout tydens aflewering. Gebruik gerus jou e-posprogram of WhatsApp hieronder."
          : "Network error while sending. You can send the prepared draft via mail client or WhatsApp below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappDraftHref = draft
    ? `${OFFICE_CONTACT.whatsappHref}?text=${encodeURIComponent(
        `${draft.subject}\n\n${draft.body}`
      )}`
    : OFFICE_CONTACT.whatsappHref;

  return (
    <div>
      <Suspense fallback={null}>
        <InterestQuerySync onSelect={setInterest} />
      </Suspense>
      <PageHead
        title={
          af
            ? "Stuur jou opdrag aan die Oryx-kantoor."
            : "Send your brief to the Oryx office."
        }
        standfirst={
          af
            ? "Dien 'n navraag vir Eienaar se Lessenaar-besigheidsadvies, Marknavorsing en Ontwikkeling of vrae oor toekomstige opleidingsareas regstreeks aan die Oryx-kantoor in."
            : "Submit an enquiry for Owner's Desk business counsel, Market R&D studies or future programme questions directly to the Oryx office."
        }
      />

      {/* Three steps */}
      <section
        id="apply-steps"
        data-chapter={af ? "Hoe dit werk" : "How it works"}
        className="on-paper section"
      >
        <div className="shell grid gap-8 md:grid-cols-3" data-reveal>
          <div className="panel p-7 grid gap-2.5 content-start">
            <h2 className="h-sub">
              {af ? "Skryf jou navraag" : "Write your enquiry"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Sluit jou naam, 'n voorkeur-antwoorkanaal en die werkarea wat jy wil bespreek hieronder in."
                : "Include your name, a preferred reply channel and the practice or research area you want to discuss."}
            </p>
          </div>
          <div className="panel p-7 grid gap-2.5 content-start">
            <h2 className="h-sub">
              {af
                ? "Stuur regstreeks of per e-posprogram"
                : "Deliver directly to the office"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Stuur die opdrag regstreeks deur hierdie vorm aan info@oryxinstitute.org, of maak dit in jou eie e-posprogram of WhatsApp oop."
                : "Submit directly through this form to info@oryxinstitute.org, or copy and open the brief in your own email or WhatsApp."}
            </p>
          </div>
          <div className="panel p-7 grid gap-2.5 content-start">
            <h2 className="h-sub">
              {af ? "Ontvang 'n antwoord" : "Receive a reply"}
            </h2>
            <p className="text-[var(--ink)] text-sm leading-relaxed">
              {af
                ? "Die Oryx-kantoor bevestig ontvangs met 'n verwysing. Kantoorure: Ma–Vr 08:00–17:00 CAT; antwoorde binne 2 werksdae."
                : "You receive a confirmation receipt with reference number. Office hours: Mon–Fri 08:00–17:00 CAT; replies within 2 working days."}
            </p>
          </div>
        </div>
      </section>

      {/* Current work summary */}
      <section
        id="apply-current"
        data-chapter={af ? "Huidige werk" : "Current work"}
        className="on-paper-2 section"
      >
        <div className="shell">
          <div className="max-w-2xl mb-8">
            <h2 className="h-section">
              {af ? "Huidige werk." : "Current work."}
            </h2>
            <p className="text-[var(--ink)] mt-3">
              {af
                ? "Die huidige dienste word hieronder gelys. Skryf aan die kantoor oor toekomstige leer vir die huidige posisie."
                : "The current services are listed below. For future learning, write to the office for the current position."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2" data-reveal>
            <div className="panel p-7 grid gap-2.5 content-start">
              <h3 className="h-sub">
                {af ? "Die Eienaar se Lessenaars" : "Owner's Desk"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Een-tot-een besigheidsadvies vir Namibiese eienaars oor begin, registrasie, aanstelling, prysbepaling, draai of afsluiting. Stem saam oor omvang met die Oryx-kantoor en verlaat elke sessie met 'n skriftelike besluitrekord."
                  : "One-on-one business counsel for Namibian owners deciding on starting, registering, hiring, pricing, pivoting or closing. Agree on scope with the Oryx office and leave each session with a written decision record."}
              </p>
            </div>
            <div className="panel p-7 grid gap-2.5 content-start">
              <h3 className="h-sub">
                {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Uitvoerbaarheidstudies, markgroottebepaling, mededingernavorsing en roete-na-mark-werk gegrond op Namibiese velddata. Die Oryx-kantoor bevestig vooraf die omvang, tydlyn en fooi vir elke opdrag."
                  : "Feasibility studies, market sizing, competitor analysis and route-to-market plans built on Namibian field data. The Oryx office confirms scope, timeline and fees before work starts."}
              </p>
            </div>
          </div>

          <div className="mt-8 panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[var(--ink)] leading-relaxed max-w-2xl">
              {af
                ? "Elke opdrag word vooraf in Namibiese dollar (NAD) gekwoteer. Geen verpligting om voort te gaan nadat jy die skriftelike kwotasie lees nie. Ma–Vr 08:00–17:00 CAT; antwoorde binne 2 werksdae."
                : "Every brief receives a flat written quote in Namibian dollars (NAD) with zero obligation to proceed after reading it. Mon–Fri 08:00–17:00 CAT; replies within 2 working days."}
            </p>
            <a
              href="/downloads/oryx-sample-decision-record.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm shrink-0 w-fit"
            >
              {af ? "Voorbeeld-PDF (2 bl.)" : "Preview sample PDF (2 pp.)"}
            </a>
          </div>
        </div>
      </section>

      {/* Enquiry composer form */}
      <section
        id="apply-composer"
        data-chapter={af ? "Jou navraag" : "Your enquiry"}
        className="on-paper section-lg"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-start">
          <div>
            <h2 className="h-section mb-3">
              {af ? "Jou navraag" : "Your enquiry"}
            </h2>
            <p className="text-[var(--ink)] measure mb-4 leading-relaxed">
              {af
                ? "Dien jou navraag regstreeks hieronder aan "
                : "Submit your brief directly below to "}
              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                className="link-type"
                onClick={() => trackEvent("mailto_click", { surface: "apply_intro", locale })}
              >
                {OFFICE_CONTACT.email}
              </a>
              {af
                ? ". 'n Afskrif word ook gestuur as jy e-pos gekies het."
                : ". An acknowledgement copy is also sent if you choose email reply."}
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn btn--outline btn--sm inline-flex items-center gap-2"
                onClick={handleCopyEmail}
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {copiedEmail
                    ? af
                      ? "Adres gekopieer"
                      : "Copied email"
                    : af
                    ? "Kopieer e-posadres"
                    : "Copy email address"}
                </span>
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="apply-name" className="field-label">
                    {af ? "Naam" : "Name"}
                  </label>
                  <input
                    id="apply-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    className="field-input"
                    placeholder={af ? "Jou volle naam" : "Your full name"}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (draft) setDraft(null);
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "apply-name-error" : undefined}
                  />
                  <p id="apply-name-error" className="field-error" role="alert">
                    {errors.name || ""}
                  </p>
                </div>

                <div>
                  <label htmlFor="apply-channel" className="field-label">
                    {af
                      ? "Hoe moet die kantoor antwoord?"
                      : "How should the office reply?"}
                  </label>
                  <select
                    id="apply-channel"
                    className="field-select"
                    value={replyChannel}
                    onChange={(e) => {
                      setReplyChannel(e.target.value as ReplyChannel);
                      setErrors((prev) => ({ ...prev, contact: undefined }));
                      if (draft) setDraft(null);
                    }}
                  >
                    <option value="email">{af ? "E-pos" : "Email"}</option>
                    <option value="phone">{af ? "Telefoon" : "Phone"}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="apply-contact" className="field-label">
                    {replyChannel === "email"
                      ? af
                        ? "E-posadres"
                        : "Email address"
                      : af
                      ? "Telefoonnommer"
                      : "Phone number"}
                  </label>
                  <input
                    id="apply-contact"
                    type={replyChannel === "email" ? "email" : "tel"}
                    autoComplete={replyChannel === "email" ? "email" : "tel"}
                    required
                    aria-required="true"
                    className="field-input"
                    placeholder={
                      replyChannel === "email"
                        ? "name@example.com"
                        : "+264 81 000 0000"
                    }
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (draft) setDraft(null);
                    }}
                    aria-invalid={Boolean(errors.contact)}
                    aria-describedby={errors.contact ? "apply-contact-error" : undefined}
                  />
                  <p id="apply-contact-error" className="field-error" role="alert">
                    {errors.contact || ""}
                  </p>
                </div>

                <div>
                  <label htmlFor="apply-interest" className="field-label">
                    {af ? "Belangstellingsveld" : "Field of interest"}
                  </label>
                  <select
                    id="apply-interest"
                    className="field-select"
                    value={interest}
                    onChange={(e) => {
                      setInterest(e.target.value as FieldOfInterest);
                      if (draft) setDraft(null);
                    }}
                  >
                    <option value="owners-desk">
                      {af ? "Die Eienaar se Lessenaars" : "Owner's Desk"}
                    </option>
                    <option value="market-rd">
                      {af ? "Marknavorsing en ontwikkeling" : "Market R&D"}
                    </option>
                    <option value="not-sure">
                      {af ? "Nog nie seker nie" : "Not sure yet"}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="apply-message" className="field-label">
                  {af ? "Boodskap, opsioneel" : "Message, optional"}
                </label>
                <textarea
                  id="apply-message"
                  className="field-textarea"
                  placeholder={
                    af
                      ? "Vertel ons wat jy nodig het en enige nuttige konteks"
                      : "Tell us what you need and any useful context"
                  }
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (draft) setDraft(null);
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "apply-message-error" : undefined}
                />
                <div className="flex justify-between items-center mt-2 meta">
                  <span>
                    {af
                      ? `Maksimum ${MAX_MESSAGE_LENGTH} karakters.`
                      : `Up to ${MAX_MESSAGE_LENGTH.toLocaleString()} characters.`}
                  </span>
                  <span className="tnum">
                    {message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                {errors.message && (
                  <p id="apply-message-error" className="field-error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div
                aria-hidden="true"
                className="sr-only"
              >
                <label htmlFor="apply-website">Website</label>
                <input
                  id="apply-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-1.5">
                <label
                  htmlFor="apply-consent"
                  className="flex items-start gap-3 text-sm text-[var(--ink)] leading-relaxed cursor-pointer min-h-[2.75rem] py-1"
                >
                  <input
                    id="apply-consent"
                    type="checkbox"
                    required
                    aria-required="true"
                    checked={consentAccepted}
                    onChange={(e) => {
                      setConsentAccepted(e.target.checked);
                      if (errors.consent) {
                        setErrors((prev) => ({ ...prev, consent: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? "apply-consent-error" : undefined}
                    className="mt-1 h-4 w-4 shrink-0 accent-[var(--maroon)]"
                  />
                  <span>
                    {af
                      ? "Ek stem in dat Oryx Instituut hierdie besonderhede verwerk om op my navraag te antwoord soos beskryf in die "
                      : "I consent to Oryx Institute processing these details to respond to my enquiry as set out in the "}
                    <AppLink
                      href={`${prefix}/legal/privacy`}
                      className="link-type font-medium"
                    >
                      {af ? "privaatheidsbeleid" : "Privacy Policy"}
                    </AppLink>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id="apply-consent-error" className="field-error" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>

              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="panel tone-card--terracotta p-4 grid gap-1.5 text-sm text-[var(--ink)]"
                >
                  <p className="font-semibold text-[var(--terracotta-ink)]">
                    {af
                      ? "Korreksies benodig voor opstel:"
                      : "Please correct the highlighted fields:"}
                  </p>
                  <ul className="list-disc pl-5 grid gap-1">
                    {errors.name && <li>{errors.name}</li>}
                    {errors.contact && <li>{errors.contact}</li>}
                    {errors.message && <li>{errors.message}</li>}
                    {errors.consent && <li>{errors.consent}</li>}
                  </ul>
                </div>
              )}

              <div className="grid gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="btn min-h-[2.75rem]"
                  >
                    {isSubmitting
                      ? af
                        ? "Stuur navraag..."
                        : "Sending enquiry..."
                      : af
                      ? "Stuur navraag"
                      : "Send enquiry"}
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline min-h-[2.75rem] inline-flex items-center gap-2"
                    onClick={handleReset}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{af ? "Herstel" : "Reset"}</span>
                  </button>
                </div>
                <p className="meta leading-relaxed">
                  {af
                    ? "Lewering geskied aan info@oryxinstitute.org. Lees ons "
                    : "Delivered directly to info@oryxinstitute.org. Read our "}
                  <AppLink
                    href={`${prefix}/legal/privacy`}
                    className="link-type font-medium"
                  >
                    {af ? "privaatheidsbeleid" : "Privacy policy"}
                  </AppLink>
                  {af ? " en " : " and "}
                  <AppLink
                    href={`${prefix}/legal/refund-policy`}
                    className="link-type font-medium"
                  >
                    {af ? "kansellasiebeleid" : "Cancellation & refund policy"}
                  </AppLink>
                  .
                </p>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="panel tone-card--terracotta p-4 text-sm text-[var(--terracotta-ink)]"
                >
                  {submitError}
                </div>
              )}

              {draft && (
                <div
                  className="panel p-6 grid gap-4"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="h-sub">
                      {submittedRef
                        ? af
                          ? "Navraag afgelewer"
                          : "Enquiry delivered"
                        : af
                        ? "Konsep gereed"
                        : "Draft prepared"}
                    </h3>
                    {submittedRef && (
                      <span className="meta font-semibold tnum text-[var(--maroon-ink)]">
                        {submittedRef}
                      </span>
                    )}
                  </div>
                  {submittedRef && (
                    <p className="text-sm text-[var(--ink)] leading-relaxed">
                      {replyChannel === "email"
                        ? af
                          ? "Jou opdrag is aan info@oryxinstitute.org afgelewer en 'n bevestigings-e-pos is aan jou gestuur."
                          : "Your brief has been delivered to info@oryxinstitute.org and a confirmation email has been sent to you."
                        : af
                        ? "Jou opdrag is aan info@oryxinstitute.org afgelewer. Die kantoor sal telefonies reageer."
                        : "Your brief has been delivered to info@oryxinstitute.org. The office will follow up by phone."}
                    </p>
                  )}
                  <div className="grid gap-1 text-sm text-[var(--ink)]">
                    <p>
                      <span className="meta font-semibold">
                        {af ? "Aan: " : "To: "}
                      </span>
                      <span className="font-medium">{OFFICE_CONTACT.email}</span>
                    </p>
                    <p>
                      <span className="meta font-semibold">
                        {af ? "Onderwerp: " : "Subject: "}
                      </span>
                      <span className="font-medium">{draft.subject}</span>
                    </p>
                  </div>
                  <div className="grid gap-1.5">
                    <span className="meta font-semibold">
                      {af ? "Boodskap:" : "Body:"}
                    </span>
                    <pre className="text-sm text-[var(--ink)] whitespace-pre-wrap font-sans leading-relaxed bg-[var(--paper)] p-4 rounded-[var(--radius-sm)]">
                      {draft.body}
                    </pre>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={draft.href}
                      className="btn"
                      onClick={() => trackEvent("mailto_click", { surface: "apply_draft", interest, locale })}
                    >
                      {af ? "Open in e-posprogram" : "Open in mail client"}
                    </a>
                    <button
                      type="button"
                      className="btn btn--outline inline-flex items-center gap-2"
                      onClick={handleCopyDraft}
                    >
                      {copiedDraft ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {copiedDraft
                          ? af
                            ? "Volledige konsep gekopieer"
                            : "Copied full draft"
                          : af
                          ? "Kopieer volledige konsep"
                          : "Copy full draft"}
                      </span>
                    </button>
                    <a
                      href={whatsappDraftHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline"
                      onClick={() => trackEvent("whatsapp_click", { surface: "apply_draft", interest, locale })}
                    >
                      {af ? "Stuur via WhatsApp" : "Send via WhatsApp"}
                    </a>
                  </div>
                </div>
              )}

              <p className="text-sm text-[var(--ink)] pt-2">
                {af ? "Geen e-posprogram nie? " : "No mail app? "}
                <a href={OFFICE_CONTACT.phoneHref} className="link-type">
                  {af ? "Bel Oryx" : "Call Oryx"}
                </a>{" "}
                {af ? "of" : "or"}{" "}
                <a
                  href={OFFICE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-type"
                  onClick={() => trackEvent("whatsapp_click", { surface: "apply_fallback", locale })}
                >
                  {af ? "WhatsApp Oryx" : "WhatsApp Oryx"}
                </a>
                .
              </p>
            </form>
          </div>

          <div className="grid gap-6">
            <div className="plate aspect-[4/3]">
              <SafeImage
                src={STORY_MEDIA.oryxCorrespondenceTray}
                alt={
                  af
                    ? "Minimalistiese skryftafel met linne-briefhoof, geelkoper briefopener en Oryx-navraagkomposisie"
                    : "Minimalist studio correspondence tray with linen letterhead stationery and brass rule"
                }
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="img-aperture" aria-hidden="true" />
            </div>
            <div className="panel p-7 grid gap-2">
              <h3 className="h-sub">
                {af
                  ? "Direkte aflewering sonder rekeninge"
                  : "Direct delivery without user accounts"}
              </h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Hierdie webwerf hou geen gebruikersrekeninge of openbare navraaglogboeke oop nie. Navrae word via transaksie-e-pos na die Oryx-kantoor gestuur; versoeke om data te sien of te skrap kan enige tyd aan info@oryxinstitute.org gestuur word."
                  : "This site keeps no user accounts or public enquiry logs. Submitting sends your brief by transactional email to the Oryx office; email info@oryxinstitute.org anytime to access or erase your correspondence."}
              </p>
            </div>
            <p className="meta leading-relaxed">
              {af
                ? "Die Oryx-kantoor ontvang navrae deur die goedgekeurde openbare e-posadres. Geen fisiese adres of besoekinligting word gepubliseer nie."
                : "The Oryx office receives enquiries through the approved public email address. No physical address or visiting instructions are published."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
