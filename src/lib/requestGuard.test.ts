import test from "node:test";
import assert from "node:assert/strict";
import {
  createRateLimiter,
  isAllowedOrigin,
  STRICT_EMAIL_RE,
} from "./requestGuard";

test("STRICT_EMAIL_RE accepts valid emails and rejects malformed values", () => {
  assert.equal(STRICT_EMAIL_RE.test("info@oryxinstitute.org"), true);
  assert.equal(STRICT_EMAIL_RE.test("name.tag+1@sub.example.na"), true);
  assert.equal(STRICT_EMAIL_RE.test("not-an-email"), false);
  assert.equal(STRICT_EMAIL_RE.test("bad@domain"), false);
  assert.equal(STRICT_EMAIL_RE.test("a@b..c"), false);
  assert.equal(STRICT_EMAIL_RE.test("user@domain.c om"), false);
});

test("createRateLimiter enforces sliding window limit and expires cleanly", () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 2 });
  assert.equal(limiter.check("1.2.3.4", 1000).allowed, true);
  assert.equal(limiter.check("1.2.3.4", 2000).allowed, true);
  const blocked = limiter.check("1.2.3.4", 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
  // Different IP still allowed
  assert.equal(limiter.check("5.6.7.8", 3000).allowed, true);
  // Window expiry frees slot
  assert.equal(limiter.check("1.2.3.4", 62_000).allowed, true);
});

test("isAllowedOrigin allows matching host and blocks cross-site origin", () => {
  const sameHost = new Request("https://www.oryxinstitute.org/api/enquiry", {
    headers: {
      origin: "https://www.oryxinstitute.org",
      host: "www.oryxinstitute.org",
    },
  });
  assert.equal(isAllowedOrigin(sameHost), true);

  const foreign = new Request("https://www.oryxinstitute.org/api/enquiry", {
    headers: {
      origin: "https://evil.example",
      host: "www.oryxinstitute.org",
    },
  });
  assert.equal(isAllowedOrigin(foreign), false);
});
