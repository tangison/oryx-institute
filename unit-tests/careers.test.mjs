import assert from "node:assert/strict";
import test from "node:test";
import { hasOpenVacancies, recruitment } from "../src/lib/careers.ts";

test("the closed campaign switch suppresses all current vacancy surfaces", () => {
  assert.equal(recruitment.status, "closed");
  assert.equal(hasOpenVacancies, false);
});
