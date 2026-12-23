import test from "node:test";
import assert from "node:assert/strict";
import {
  estimateVetLevy,
  formatNad,
  parseNadAmount,
  scoreReadinessChecklist,
  VET_LEVY_THRESHOLD_NAD,
} from "./levy";

test("parseNadAmount handles commas, currency prefixes, spaces, and invalid inputs", () => {
  assert.equal(parseNadAmount("N$ 1,200,000"), 1_200_000);
  assert.equal(parseNadAmount("850 000.50"), 850_000.5);
  assert.equal(parseNadAmount(""), 0);
  assert.equal(parseNadAmount("abc"), 0);
});

test("estimateVetLevy returns zero below N$1,000,000 threshold", () => {
  const under = estimateVetLevy(999_999);
  assert.equal(under.valid, true);
  assert.equal(under.isAboveThreshold, false);
  assert.equal(under.annualLevyNad, 0);
  assert.equal(under.monthlyLevyNad, 0);
  assert.equal(under.distanceToThresholdNad, 1);
});

test("estimateVetLevy calculates 1% annual and monthly levy at and above threshold", () => {
  const exact = estimateVetLevy(VET_LEVY_THRESHOLD_NAD);
  assert.equal(exact.isAboveThreshold, true);
  assert.equal(exact.annualLevyNad, 10_000);
  assert.equal(exact.monthlyLevyNad, 833.33);
  assert.equal(exact.distanceToThresholdNad, 0);

  const larger = estimateVetLevy(2_400_000);
  assert.equal(larger.annualLevyNad, 24_000);
  assert.equal(larger.monthlyLevyNad, 2_000);
});

test("estimateVetLevy guards negative and non-finite inputs", () => {
  const neg = estimateVetLevy(-500);
  assert.equal(neg.valid, false);
  assert.equal(neg.annualLevyNad, 0);

  const nan = estimateVetLevy(Number.NaN);
  assert.equal(nan.valid, false);
  assert.equal(nan.annualLevyNad, 0);
});

test("formatNad formats whole and fractional amounts consistently", () => {
  assert.equal(formatNad(10000), "N$ 10,000");
  assert.equal(formatNad(833.33), "N$ 833.33");
});

test("scoreReadinessChecklist computes progress and recommends appropriate desk", () => {
  const empty = scoreReadinessChecklist([]);
  assert.equal(empty.completed, 0);
  assert.equal(empty.percent, 0);
  assert.equal(empty.recommendedInterest, "market-rd");

  const demandChecked = scoreReadinessChecklist(["buyer-evidence", "written-decision"]);
  assert.equal(demandChecked.completed, 2);
  assert.equal(demandChecked.percent, 40);
  assert.equal(demandChecked.recommendedInterest, "owners-desk");

  const full = scoreReadinessChecklist([
    "written-decision",
    "unit-margin",
    "cash-buffer",
    "buyer-evidence",
    "compliance-check",
  ]);
  assert.equal(full.completed, 5);
  assert.equal(full.percent, 100);
  assert.equal(full.missingIds.length, 0);
});
