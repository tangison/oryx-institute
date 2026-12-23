import test from "node:test";
import assert from "node:assert/strict";
import {
  buildUnsubscribeUrl,
  createUnsubscribeToken,
  verifyUnsubscribeToken,
} from "./unsubscribe";

test("unsubscribe tokens round-trip and reject tampering", () => {
  const secret = "test-unsubscribe-secret-key-123456";
  const token = createUnsubscribeToken("Reader@Example.NA", secret);
  assert.ok(token);
  assert.equal(verifyUnsubscribeToken(token, secret), "reader@example.na");
  assert.equal(verifyUnsubscribeToken(`${token}x`, secret), null);
  assert.equal(verifyUnsubscribeToken(token, "wrong-secret-key-123456"), null);

  const url = buildUnsubscribeUrl("reader@example.na", secret);
  assert.ok(url?.startsWith("https://www.oryxinstitute.org/api/unsubscribe?token="));
});
