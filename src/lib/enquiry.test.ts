import test from "node:test";
import assert from "node:assert/strict";
import { buildEnquiryMailto, MAX_MESSAGE_LENGTH, validateEnquiry } from "./enquiry";

test("validateEnquiry flags missing name, invalid email, and unchecked consent", () => {
  const errors = validateEnquiry(
    {
      name: " ",
      replyChannel: "email",
      contact: "not-an-email",
      interest: "owners-desk",
      message: "",
      consentAccepted: false,
    },
    "en"
  );
  assert.ok(errors.name);
  assert.ok(errors.contact);
  assert.ok(errors.consent);
  assert.equal(errors.message, undefined);
});

test("validateEnquiry validates phone channel and message limit", () => {
  const okErrors = validateEnquiry(
    {
      name: "Tangi Iigonda",
      replyChannel: "phone",
      contact: "+264 81 555 1234",
      interest: "market-rd",
      message: "Need market sizing in Windhoek.",
    },
    "en"
  );
  assert.deepEqual(okErrors, {});

  const badPhoneSpaces = validateEnquiry(
    {
      name: "Tangi Iigonda",
      replyChannel: "phone",
      contact: "+   ---  ",
      interest: "market-rd",
      message: "",
    },
    "en"
  );
  assert.ok(badPhoneSpaces.contact);

  const badPhoneShort = validateEnquiry(
    {
      name: "Tangi Iigonda",
      replyChannel: "phone",
      contact: "+264 81",
      interest: "owners-desk",
      message: "",
    },
    "en"
  );
  assert.ok(badPhoneShort.contact);

  const longErrors = validateEnquiry(
    {
      name: "Tangi Iigonda",
      replyChannel: "email",
      contact: "hello@example.com",
      interest: "not-sure",
      message: "a".repeat(MAX_MESSAGE_LENGTH + 1),
    },
    "af"
  );
  assert.ok(longErrors.message);
});

test("buildEnquiryMailto builds encoded mailto URL without losing details", () => {
  const draft = buildEnquiryMailto(
    {
      name: "Nadia Shikongo",
      replyChannel: "email",
      contact: "nadia@example.na",
      interest: "market-rd",
      message: "Hospitality feasibility study.",
    },
    "en"
  );
  assert.ok(draft.href.startsWith("mailto:info@oryxinstitute.org?subject="));
  assert.ok(draft.subject.includes("Market R&D"));
  assert.ok(draft.body.includes("nadia@example.na"));
  assert.ok(draft.body.includes("Hospitality feasibility study."));
});
