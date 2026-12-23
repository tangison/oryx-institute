import test from "node:test";
import assert from "node:assert/strict";
import {
  buildDispatchConfirmationEmail,
  buildDispatchOfficeEmail,
  buildEnquiryConfirmationEmail,
  buildEnquiryOfficeEmail,
  escapeHtml,
  formatReferenceId,
  sanitizeHeaderValue,
} from "./email";

test("escapeHtml neutralizes HTML injection tags and quotes", () => {
  const raw = `<script>alert("xss")</script> & 'quoted'`;
  const safe = escapeHtml(raw);
  assert.equal(safe.includes("<script>"), false);
  assert.equal(safe.includes("&lt;script&gt;"), true);
  assert.equal(safe.includes("&quot;xss&quot;"), true);
  assert.equal(safe.includes("&#39;quoted&#39;"), true);
});

test("sanitizeHeaderValue strips newlines to block header injection", () => {
  const cleaned = sanitizeHeaderValue("Hello\r\nBcc: attacker@evil.test\nWorld");
  assert.equal(/[\r\n]/.test(cleaned), false);
  assert.equal(cleaned, "Hello Bcc: attacker@evil.test World");
});

test("enquiry emails include official Oryx branding, escaped input, square CTA, and reference ID", () => {
  const payload = {
    name: "Tangi <Tester>",
    replyChannel: "email" as const,
    contact: "tester@example.com",
    interest: "owners-desk" as const,
    message: "Need help sizing Windhoek retail.\nSecond line.",
    locale: "en" as const,
    referenceId: "ORYX-ENQ-20261217-ABCD",
  };

  const office = buildEnquiryOfficeEmail(payload);
  assert.ok(office.subject.includes("ORYX-ENQ-20261217-ABCD"));
  assert.ok(office.htmlContent.includes("https://www.oryxinstitute.org/brand/icon-192.png"));
  assert.ok(office.htmlContent.includes("Tangi &lt;Tester&gt;"));
  assert.equal(office.htmlContent.includes("<Tester>"), false);
  assert.ok(office.htmlContent.includes("border-radius:0;"));

  const receipt = buildEnquiryConfirmationEmail({ ...payload, locale: "af" });
  assert.ok(receipt.subject.includes("Navraag ontvang"));
  assert.ok(receipt.htmlContent.includes("Ontvangserkenning"));
});

test("dispatch emails render bilingual confirmation without CC number and include unsubscribe link", () => {
  const ref = formatReferenceId("DSP");
  assert.ok(ref.startsWith("ORYX-DSP-"));

  const payload = {
    name: "Lukas",
    email: "lukas@example.na",
    agreed: true,
    locale: "en" as const,
  };

  const office = buildDispatchOfficeEmail(payload, ref);
  const confirm = buildDispatchConfirmationEmail(payload, ref, {
    unsubscribeUrl: "https://www.oryxinstitute.org/api/unsubscribe?token=abc.def",
  });
  assert.ok(office.htmlContent.includes("lukas@example.na"));
  assert.ok(confirm.htmlContent.includes("Oryx Polytechnic Institute"));
  assert.equal(confirm.htmlContent.includes("CC/2026/12517"), false);
  assert.equal(office.htmlContent.includes("CC/2026/12517"), false);
  assert.ok(confirm.htmlContent.includes("/api/unsubscribe?token=abc.def"));
  assert.equal(confirm.headers?.["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
});
