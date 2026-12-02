"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

type ContactMethod = "email" | "phone";
type Errors = { name?: string; contact?: string };

const copy = {
  en: {
    name: "Name",
    namePlaceholder: "Your name",
    nameError: "Add your name.",
    replyMethod: "Reply by",
    email: "Email",
    phone: "Phone",
    contact: (method: ContactMethod) => (method === "email" ? "Email address" : "Phone number"),
    contactPlaceholder: (method: ContactMethod) => (method === "email" ? "name@example.com" : "+264 81 234 5678"),
    contactError: "Add a way for the Oryx office to reply.",
    topic: "What is this about?",
    topics: ["Ventures", "Research", "Practice", "Corner Spa", "Something else"],
    message: "Message",
    messagePlaceholder: "What would you like to ask?",
    submit: "Prepare email",
    subject: (topic: string) => `Oryx Institute enquiry: ${topic}`,
    body: (name: string, contact: string, topic: string, message: string) =>
      ["Hello Oryx Institute,", "", `Name: ${name}`, `Reply to: ${contact}`, `Topic: ${topic}`, message ? `Message: ${message}` : null]
        .filter(Boolean)
        .join("\n"),
  },
  af: {
    name: "Naam",
    namePlaceholder: "Jou naam",
    nameError: "Voeg jou naam by.",
    replyMethod: "Antwoord deur",
    email: "E-pos",
    phone: "Telefoon",
    contact: (method: ContactMethod) => (method === "email" ? "E-posadres" : "Telefoonnommer"),
    contactPlaceholder: (method: ContactMethod) => (method === "email" ? "naam@voorbeeld.com" : "+264 81 234 5678"),
    contactError: "Voeg ’n manier by waarop die Oryx-kantoor kan antwoord.",
    topic: "Waaroor gaan dit?",
    topics: ["Ondernemings", "Navorsing", "Praktyk", "Corner Spa", "Iets anders"],
    message: "Boodskap",
    messagePlaceholder: "Wat wil jy vra?",
    submit: "Berei e-pos voor",
    subject: (topic: string) => `Oryx Institute-navraag: ${topic}`,
    body: (name: string, contact: string, topic: string, message: string) =>
      ["Hallo Oryx Institute,", "", `Naam: ${name}`, `Antwoord aan: ${contact}`, `Onderwerp: ${topic}`, message ? `Boodskap: ${message}` : null]
        .filter(Boolean)
        .join("\n"),
  },
};

export function ApplyForm({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [name, setName] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("email");
  const [contact, setContact] = useState("");
  const [topic, setTopic] = useState(t.topics[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = t.nameError;
    if (!contact.trim()) next.contact = t.contactError;
    setErrors(next);
    if (Object.keys(next).length) {
      if (next.name) nameRef.current?.focus();
      else contactRef.current?.focus();
      return;
    }
    const href = `mailto:${site.email}?subject=${encodeURIComponent(t.subject(topic))}&body=${encodeURIComponent(t.body(name.trim(), contact.trim(), topic, message.trim()))}`;
    window.location.href = href;
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-7">
      <div className="grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="field-label">{t.name}</label>
          <input
            ref={nameRef}
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            className="field-input"
            placeholder={t.namePlaceholder}
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={errors.name ? true : undefined}
          />
          {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="enquiry-reply" className="field-label">{t.replyMethod}</label>
          <select
            id="enquiry-reply"
            className="field-select"
            value={contactMethod}
            onChange={(event) => setContactMethod(event.target.value as ContactMethod)}
          >
            <option value="email">{t.email}</option>
            <option value="phone">{t.phone}</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="enquiry-contact" className="field-label">{t.contact(contactMethod)}</label>
        <input
          ref={contactRef}
          id="enquiry-contact"
          name="contact"
          type={contactMethod === "email" ? "email" : "tel"}
          inputMode={contactMethod === "email" ? "email" : "tel"}
          className="field-input"
          placeholder={t.contactPlaceholder(contactMethod)}
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          aria-invalid={errors.contact ? true : undefined}
        />
        {errors.contact && <p className="field-error" role="alert">{errors.contact}</p>}
      </div>
      <div>
        <label htmlFor="enquiry-topic" className="field-label">{t.topic}</label>
        <select id="enquiry-topic" className="field-select" value={topic} onChange={(event) => setTopic(event.target.value)}>
          {t.topics.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="enquiry-message" className="field-label">{t.message}</label>
        <textarea
          id="enquiry-message"
          rows={5}
          maxLength={1200}
          className="field-textarea"
          placeholder={t.messagePlaceholder}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>
      <button type="submit" className="btn">{t.submit}</button>
    </form>
  );
}
