import test from "node:test";
import assert from "node:assert/strict";
import {
  CONTACT_LIMITS,
  isSuspiciousSubmissionTiming,
  validateContactForm,
} from "./contact";

test("validateContactForm accepts valid payload with optional phone omitted", () => {
  const errors = validateContactForm(
    {
      name: "Nadia Shikongo",
      email: "nadia@example.na",
      phone: "",
      subject: "Windhoek market study",
      message: "We would like to discuss scope for a primary market research study.",
    },
    "en"
  );
  assert.deepEqual(errors, {});
});

test("validateContactForm accepts valid optional phone and rejects malformed fields", () => {
  const ok = validateContactForm(
    {
      name: "Lukas",
      email: "lukas@example.na",
      phone: "+264 81 555 1234",
      subject: "Navorsingsvraag",
      message: "Ons soek 'n kwotasie vir 'n veldstudie in Namibië.",
    },
    "af"
  );
  assert.deepEqual(ok, {});

  const bad = validateContactForm(
    {
      name: "A",
      email: "bad-email",
      phone: "123",
      subject: "Hi",
      message: "Short",
    },
    "en"
  );
  assert.ok(bad.name);
  assert.ok(bad.email);
  assert.ok(bad.phone);
  assert.ok(bad.subject);
  assert.ok(bad.message);
});

test("isSuspiciousSubmissionTiming flags missing, too-fast, or expired timestamps", () => {
  const now = 1_700_000_000_000;
  assert.equal(isSuspiciousSubmissionTiming(undefined, now), true);
  assert.equal(isSuspiciousSubmissionTiming("12345", now), true);
  assert.equal(isSuspiciousSubmissionTiming(now - 300, now), true);
  assert.equal(
    isSuspiciousSubmissionTiming(now - CONTACT_LIMITS.maxSubmitElapsedMs - 10, now),
    true
  );
  assert.equal(isSuspiciousSubmissionTiming(now - 4_000, now), false);
});
