export const VET_LEVY_THRESHOLD_NAD = 1_000_000;
export const VET_LEVY_RATE = 0.01;

export interface VetLevyEstimate {
  valid: boolean;
  annualPayrollNad: number;
  thresholdNad: number;
  ratePercent: number;
  isAboveThreshold: boolean;
  annualLevyNad: number;
  monthlyLevyNad: number;
  distanceToThresholdNad: number;
}

export function parseNadAmount(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  if (!cleaned) return 0;
  const parts = cleaned.split(".");
  const normalized = parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(value, 1_000_000_000_000);
}

/**
 * Estimates Namibia's statutory VET Training Levy based on Namibia Training
 * Authority (NTA) published guidance: 1% of annual payroll for employers with
 * an actual or estimated annual payroll of N$1,000,000 or more.
 */
export function estimateVetLevy(annualPayrollNad: number): VetLevyEstimate {
  const safePayroll =
    Number.isFinite(annualPayrollNad) && annualPayrollNad >= 0
      ? Math.round(annualPayrollNad * 100) / 100
      : 0;
  const valid = Number.isFinite(annualPayrollNad) && annualPayrollNad >= 0;
  const isAboveThreshold = valid && safePayroll >= VET_LEVY_THRESHOLD_NAD;
  const annualLevyNad = isAboveThreshold
    ? Math.round(safePayroll * VET_LEVY_RATE * 100) / 100
    : 0;
  const monthlyLevyNad = isAboveThreshold
    ? Math.round((annualLevyNad / 12) * 100) / 100
    : 0;
  const distanceToThresholdNad = isAboveThreshold
    ? 0
    : Math.max(0, Math.round((VET_LEVY_THRESHOLD_NAD - safePayroll) * 100) / 100);

  return {
    valid,
    annualPayrollNad: safePayroll,
    thresholdNad: VET_LEVY_THRESHOLD_NAD,
    ratePercent: VET_LEVY_RATE * 100,
    isAboveThreshold,
    annualLevyNad,
    monthlyLevyNad,
    distanceToThresholdNad,
  };
}

export function formatNad(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const hasCents = Math.abs(rounded % 1) > 0.001;
  return `N$ ${rounded.toLocaleString("en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  })}`;
}

export const READINESS_CHECK_IDS = [
  "written-decision",
  "unit-margin",
  "cash-buffer",
  "buyer-evidence",
  "compliance-check",
] as const;

export type ReadinessCheckId = (typeof READINESS_CHECK_IDS)[number];

export interface ReadinessSummary {
  total: number;
  completed: number;
  percent: number;
  missingIds: ReadinessCheckId[];
  recommendedInterest: "owners-desk" | "market-rd";
}

export function scoreReadinessChecklist(
  checked: Iterable<ReadinessCheckId>
): ReadinessSummary {
  const set = new Set<ReadinessCheckId>(checked);
  const missingIds = READINESS_CHECK_IDS.filter((id) => !set.has(id));
  const total = READINESS_CHECK_IDS.length;
  const completed = total - missingIds.length;
  const percent = Math.round((completed / total) * 100);
  const recommendedInterest = missingIds.includes("buyer-evidence")
    ? "market-rd"
    : "owners-desk";

  return {
    total,
    completed,
    percent,
    missingIds,
    recommendedInterest,
  };
}
