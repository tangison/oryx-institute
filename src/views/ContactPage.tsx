"use client";

import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { PageHead } from "../components/PageHead";
import { AppLink, useRouter } from "../context/RouterContext";
import { OFFICE_CONTACT, SOCIAL_CHANNELS } from "../data/site";
import { trackEvent } from "../lib/analytics";
import {
  CONTACT_LIMITS,
  validateContactForm,
  type ContactFormErrors,
} from "../lib/contact";

export function ContactPage() {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const startedAtRef = useRef<number>(Date.now());

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    setSubmittedRef(null);

    const validationErrors = validateContactForm(
      { name, email, phone, subject, message },
      locale
    );
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
          startedAt: startedAtRef.current,
          locale,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceId?: string;
        errors?: ContactFormErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        } else {
          setSubmitError(
            payload.error ||
              (af
                ? "Kon nie die boodskap tans stuur nie. Skryf gerus direk na info@oryxinstitute.org."
                : "Unable to send your message right now. Please write directly to info@oryxinstitute.org.")
          );
        }
        return;
      }

      setSubmittedRef(payload.referenceId ?? "SENT");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setErrors({});
      startedAtRef.current = Date.now();
      trackEvent("apply_enquiry_submit", { surface: "contact_form", locale });
    } catch {
      setSubmitError(
        af
          ? "Netwerkfout. Probeer asseblief weer of skryf aan info@oryxinstitute.org."
          : "Network error. Please try again or email info@oryxinstitute.org directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <PageHead
        title={af ? "Kontak Oryx." : "Contact Oryx."}
        standfirst={
          af
            ? "Stuur ’n boodskap aan die Windhoek-kantoor, of skakel en WhatsApp direk."
            : "Write to the Windhoek office below, or reach us by phone and WhatsApp."
        }
      />

      <section
        id="contact-form"
        data-chapter={af ? "Stuur ’n boodskap" : "Write to us"}
        className="on-paper section"
      >
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start">
          {/* Branded Contact Form */}
          <div className="glass-card p-7 sm:p-10 grid gap-6" data-reveal>
            <div className="grid gap-2">
              <span className="micro-label text-[var(--maroon)]">
                {af ? "Direkte navraag" : "Direct enquiry"}
              </span>
              <h2 className="h-section">
                {af ? "Stuur ’n boodskap." : "Send a message."}
              </h2>
              <p className="text-sm text-[var(--ink-75)] leading-relaxed max-w-[54ch]">
                {af
                  ? "Alle boodskappe gaan regstreeks na info@oryxinstitute.org. Ons antwoord Ma–Vr, 08:00–17:00 CAT, binne 2 werksdae."
                  : "Every message delivers directly to info@oryxinstitute.org. Replies go out Mon–Fri, 08:00–17:00 CAT, within 2 working days."}
              </p>
            </div>

            {submittedRef && (
              <div
                role="status"
                aria-live="polite"
                className="p-5 rounded-[3px] bg-[var(--paper-2)] dark:bg-white/[0.08] border border-[var(--maroon)]/30 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[var(--maroon)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="grid gap-1 text-sm">
                  <p className="font-semibold text-[var(--ink)]">
                    {af ? "Boodskap ontvang." : "Message sent."}
                  </p>
                  <p className="text-[var(--ink-75)] leading-relaxed">
                    {af
                      ? `Dankie. Jou boodskap is na die Oryx-kantoor gestuur. Verwysing: ${submittedRef}.`
                      : `Thank you. Your message has been sent to the Oryx office. Reference: ${submittedRef}.`}
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-5 rounded-[3px] bg-[var(--maroon)]/10 border border-[var(--maroon)]/40 flex items-start gap-3"
              >
                <AlertCircle
                  className="w-5 h-5 text-[var(--maroon)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-[var(--ink)] leading-relaxed">{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="grid gap-5">
              {/* Hidden honeypot field against automated bots */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="contact-name" className="field-label">
                    {af ? "Naam *" : "Name *"}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={CONTACT_LIMITS.maxName}
                    className="field-input"
                    placeholder={af ? "Jou volle naam" : "Your full name"}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="contact-email" className="field-label">
                    {af ? "E-posadres *" : "Email address *"}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={CONTACT_LIMITS.maxEmail}
                    className="field-input"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="field-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label htmlFor="contact-phone" className="field-label">
                    {af ? "Telefoon (opsioneel)" : "Phone (optional)"}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={CONTACT_LIMITS.maxPhone}
                    className="field-input"
                    placeholder="+264 81 000 0000"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" className="field-error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="grid gap-1.5">
                  <label htmlFor="contact-subject" className="field-label">
                    {af ? "Onderwerp *" : "Subject *"}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={CONTACT_LIMITS.maxSubject}
                    className="field-input"
                    placeholder={
                      af ? "Waaroor gaan jou navraag?" : "What is your enquiry about?"
                    }
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="field-error" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="contact-message" className="field-label">
                  {af ? "Boodskap *" : "Message *"}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={CONTACT_LIMITS.maxMessage}
                  className="field-textarea"
                  placeholder={
                    af
                      ? "Beskryf jou navorsingsvraag, tydlyn of versoek."
                      : "Describe your research question, timeline, or enquiry."
                  }
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                <div className="flex items-center justify-between gap-4 text-xs text-[var(--muted)]">
                  <span>
                    {errors.message ? (
                      <span id="contact-message-error" className="field-error" role="alert">
                        {errors.message}
                      </span>
                    ) : af ? (
                      "Minstens 10 karakters."
                    ) : (
                      "At least 10 characters."
                    )}
                  </span>
                  <span className="tnum">
                    {message.length} / {CONTACT_LIMITS.maxMessage}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn--maroon disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>
                    {isSubmitting
                      ? af
                        ? "Stuur tans..."
                        : "Sending..."
                      : af
                      ? "Stuur boodskap"
                      : "Send message"}
                  </span>
                  {!isSubmitting && (
                    <ArrowRight className="btn-arr w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  )}
                </button>

                <p className="text-xs text-[var(--muted)]">
                  {af ? "Sien ons " : "Read our "}
                  <AppLink href={`${prefix}/legal/privacy`} className="link-type">
                    {af ? "privaatheidsbeleid" : "Privacy Policy"}
                  </AppLink>
                  .
                </p>
              </div>
            </form>
          </div>

          {/* Direct Office Channels & Public Particulars */}
          <div className="grid gap-6 content-start">
            <div className="grid gap-3" data-reveal>
              <a
                href={OFFICE_CONTACT.phoneHref}
                className="panel-interactive p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="meta mb-1">{af ? "Telefoon" : "Phone"}</p>
                  <p className="font-serif text-xl tnum text-[var(--ink)]">
                    {OFFICE_CONTACT.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={OFFICE_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { surface: "contact", locale })}
                className="panel-interactive p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="meta mb-1">WhatsApp</p>
                  <p className="font-serif text-xl tnum text-[var(--ink)]">
                    {OFFICE_CONTACT.phoneDisplay}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${OFFICE_CONTACT.email}`}
                onClick={() => trackEvent("mailto_click", { surface: "contact", locale })}
                className="panel-interactive p-6 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="meta mb-1">{af ? "E-pos" : "Email"}</p>
                  <p className="font-serif text-xl text-[var(--ink)]">{OFFICE_CONTACT.email}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--maroon-ink)]" aria-hidden="true" />
              </a>
            </div>

            <div className="panel p-6 grid gap-2">
              <p className="meta">{af ? "Kantoorure" : "Office hours"}</p>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Maandag tot Vrydag, 08:00 tot 17:00 CAT. Antwoord binne 2 werksdae."
                  : "Monday to Friday, 08:00 to 17:00 CAT. Replies within 2 working days."}
              </p>
            </div>

            <div className="panel p-6 grid gap-2">
              <p className="meta">Status</p>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Oryx bedryf ’n kantoor in Windhoek en is besig met registrasie as opleidingsverskaffer by die Namibia Training Authority (NTA). Geen openbare kampus is oop nie."
                  : "Oryx operates an office in Windhoek and is pursuing training-provider registration with the Namibia Training Authority (NTA). No public campus is open yet."}
              </p>
            </div>

            <div className="panel p-6 grid gap-3">
              <h3 className="h-sub">{af ? "Amptelike skakels." : "Official links."}</h3>
              <p className="text-[var(--ink)] text-sm leading-relaxed">
                {af
                  ? "Alle navrae, navorsing en sosiale kanale op een blad."
                  : "Enquiries, research, and social channels on one page."}
              </p>
              <div className="pt-1">
                <AppLink href={`${prefix}/links`} className="btn">
                  {af ? "Open die Skakelhub" : "Open the Link Hub"}
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact-social"
        data-chapter={af ? "Sosiale kanale" : "Social channels"}
        className="on-paper-2 section"
      >
        <div className="shell grid gap-8">
          <div className="max-w-2xl">
            <h2 className="h-section mb-3">
              {af ? "Amptelike sosiale kanale" : "Official social channels"}
            </h2>
            <p className="text-[var(--ink)] leading-relaxed">
              {af
                ? "Gebruik die vorm of kantoorkanale hierbo vir navrae of vennootskappe."
                : "Use the form or office channels above for enquiries or partnerships."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {SOCIAL_CHANNELS.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-interactive p-5 flex items-center justify-between"
              >
                <span className="font-serif text-lg text-[var(--ink)]">{ch.label}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--maroon-ink)]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
