import assert from "node:assert/strict";
import test from "node:test";
import { isRecruitmentOpen, recruitment } from "../src/lib/careers.ts";

const deadline = Date.parse(recruitment.closesAt);

test("recruitment is open immediately before its published closing instant", () => {
  assert.equal(isRecruitmentOpen(new Date(deadline - 1)), true);
});

test("recruitment closes at the published closing instant", () => {
  assert.equal(isRecruitmentOpen(new Date(deadline)), false);
});

test("recruitment remains closed after its published closing instant", () => {
  assert.equal(isRecruitmentOpen(new Date(deadline + 1)), false);
  assert.equal(isRecruitmentOpen(new Date("2026-11-28T00:00:00+02:00")), false);
});
