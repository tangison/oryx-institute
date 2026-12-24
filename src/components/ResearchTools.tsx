"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import { AppLink, useRouter } from "../context/RouterContext";
import {
  estimateVetLevy,
  formatNad,
  parseNadAmount,
  READINESS_CHECK_IDS,
  scoreReadinessChecklist,
  VET_LEVY_THRESHOLD_NAD,
  type ReadinessCheckId,
} from "../lib/levy";

const PRESETS = [
  { label: "N$ 500k", value: "500000" },
  { label: "N$ 1M", value: "1000000" },
  { label: "N$ 2.5M", value: "2500000" },
  { label: "N$ 5M", value: "5000000" },
];

const SLIDER_MAX = 10000000;

export function ResearchTools({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const { locale } = useRouter();
  const af = locale === "af";
  const prefix = af ? "/af" : "";

  const [payrollInput, setPayrollInput] = useState("1200000");
  const [checkedItems, setCheckedItems] = useState<ReadinessCheckId[]>([]);

  const payrollValue = useMemo(() => parseNadAmount(payrollInput), [payrollInput]);
  const estimate = useMemo(() => estimateVetLevy(payrollValue), [payrollValue]);
  const readiness = useMemo(
    () => scoreReadinessChecklist(checkedItems),
    [checkedItems]
  );

  const sliderValue = Math.min(Math.max(Math.round(payrollValue), 0), SLIDER_MAX);
  const progressPercent = Math.round((readiness.completed / readiness.total) * 100);

  const toggleCheck = (id: ReadinessCheckId) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checklistCopy: Record<
    ReadinessCheckId,
    { title: string; detail: string }
  > = af
    ? {
        "written-decision": {
          title: "Die besluit is op skrif gestel",
          detail: "Jy kan die aanstelling, prysverandering of uitbreiding in een sin neerskryf.",
        },
        "unit-margin": {
          title: "Eenheidsmarge dek direkte koste",
          detail: "Jou bruto marge per verkoop is bevestig nadat veranderlike koste afgetrek is.",
        },
        "cash-buffer": {
          title: "Kontanttydsberekening is getoets",
          detail: "Jy het 3 maande se vaste koste en tydsberekening vir betalings in rekening gebring.",
        },
        "buyer-evidence": {
          title: "Betalende koopvraag is geverifieer",
          detail: "Regte kliënte het prys en gebruik in die mark bevestig, nie net menings nie.",
        },
        "compliance-check": {
          title: "Wetlike en heffingsreëls is nagegaan",
          detail: "BIPA-, belasting- en VET-heffingsdrempels is direk by die betrokke owerhede nagegaan.",
        },
      }
    : {
        "written-decision": {
          title: "The decision is in writing",
          detail: "You can state the hire, price change, or launch in one sentence.",
        },
        "unit-margin": {
          title: "Unit margin covers direct cost",
          detail: "Each sale leaves a positive margin after direct labour and goods.",
        },
        "cash-buffer": {
          title: "Cash timing is tested",
          detail: "You hold at least three months of fixed costs in cash.",
        },
        "buyer-evidence": {
          title: "Paying demand is confirmed",
          detail: "Real buyers have accepted the price, not only answered a survey.",
        },
        "compliance-check": {
          title: "Statutory thresholds are checked",
          detail: "Tax, employer, and levy rules are confirmed with each authority.",
        },
      };

  const inner = (
    <div className="grid gap-12">
      {!embedded && (
        <div className="max-w-3xl grid gap-4" data-reveal>
          <p className="kicker">
            <span className="kicker-rule" aria-hidden="true" />
            <span>
              {af
                ? "Gratis beplanningshulpmiddels"
                : "Free planning tools"}
            </span>
          </p>
          <h2 className="h-section">
            {af
              ? "Toets syfers voordat jy spandeer."
              : "Check numbers before you spend."}
          </h2>
          <p className="measure text-[var(--ink)]">
            {af
              ? "Bereken die Namibiese VET-opleidingsheffing volgens die NTA-reël, of toets jou besluitgereedheid. Invoere bly in jou blaaier."
              : "Estimate Namibia’s Vocational Education and Training levy using the NTA rule, or check decision readiness. Inputs stay in your browser."}
          </p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2 items-stretch">
        {/* Tool 1: VET Training Levy Estimator */}
        <article className="tool-card flex flex-col justify-between gap-8" data-reveal>
          <div className="grid gap-6">
            <div className="grid gap-2">
              <p className="kicker">
                <span className="kicker-rule" aria-hidden="true" />
                <span>
                  {af ? "Gegrond op Navorsingsnota 3" : "Research Note 3"}
                </span>
              </p>
              <h3 className="h-sub">
                {af
                  ? "Namibiese VET-opleidingsheffing"
                  : "Namibia VET levy estimator"}
              </h3>
              <p className="text-[var(--ink)] text-base leading-relaxed">
                {af
                  ? "Werkgewers met ’n jaarlikse betaalstaat van N$1,000,000 of meer betaal 1% aan die Nasionale Opleidingsfonds."
                  : "Employers with an annual payroll of N$1,000,000 or more pay 1% to the National Training Fund."}
              </p>
            </div>

            <div className="grid gap-4">
              <label
                htmlFor={embedded ? "home-vet-payroll-input" : "vet-payroll-input"}
                className="text-sm font-semibold text-[var(--ink)]"
              >
                {af ? "Jaarlikse betaalstaat (NAD)" : "Estimated annual payroll (NAD)"}
              </label>

              <input
                id={embedded ? "home-vet-payroll-input" : "vet-payroll-input"}
                type="text"
                inputMode="decimal"
                value={payrollInput}
                onChange={(e) => setPayrollInput(e.target.value)}
                placeholder="1200000"
                className="field-input tnum"
              />

              <div className="grid gap-1.5">
                <input
                  type="range"
                  aria-label={
                    af ? "Jaarlikse betaalstaat-skuifbalk" : "Annual payroll slider"
                  }
                  min={0}
                  max={SLIDER_MAX}
                  step={50000}
                  value={sliderValue}
                  onChange={(e) => setPayrollInput(e.target.value)}
                  className="levy-slider"
                />
                <div className="flex justify-between text-xs text-[var(--muted)] tnum">
                  <span>N$ 0</span>
                  <span>N$ 1M</span>
                  <span>N$ 5M</span>
                  <span>N$ 10M+</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setPayrollInput(preset.value)}
                    className={
                      payrollInput === preset.value
                        ? "btn btn--maroon btn--sm"
                        : "btn btn--glass btn--sm"
                    }
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              aria-live="polite"
              className="levy-output grid gap-4 sm:grid-cols-2"
            >
              <div className="grid gap-1">
                <span className="micro-label">
                  {af ? "Jaarlikse heffing" : "Annual levy"}
                </span>
                <span
                  data-testid="vet-annual-output"
                  className="font-serif text-3xl text-[var(--ink)] tnum"
                >
                  {formatNad(estimate.annualLevyNad)}
                </span>
              </div>
              <div className="grid gap-1">
                <span className="micro-label">
                  {af ? "Maandelikse betaling" : "Monthly payment"}
                </span>
                <span
                  data-testid="vet-monthly-output"
                  className="font-serif text-3xl text-[var(--maroon)] tnum"
                >
                  {formatNad(estimate.monthlyLevyNad)}
                </span>
              </div>
              <p className="sm:col-span-2 text-xs text-[var(--ink)] leading-relaxed pt-3 border-t border-[var(--hairline)]">
                {estimate.isAboveThreshold
                  ? af
                    ? `Bo die drempel van ${formatNad(VET_LEVY_THRESHOLD_NAD)} teen ${estimate.ratePercent}%. Bevestig reëls direk by die NTA.`
                    : `Above the ${formatNad(VET_LEVY_THRESHOLD_NAD)} threshold at ${estimate.ratePercent}%. Confirm exact rules with the NTA.`
                  : af
                  ? `${formatNad(estimate.distanceToThresholdNad)} onder die drempel van ${formatNad(VET_LEVY_THRESHOLD_NAD)}. Beraamde heffing is N$ 0.`
                  : `${formatNad(estimate.distanceToThresholdNad)} below the ${formatNad(VET_LEVY_THRESHOLD_NAD)} threshold. Estimated levy is N$ 0.`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--hairline)]">
            <a
              href="https://www.nta.com.na/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-sweep-link inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <span>
                {af ? "Bevestig by nta.com.na" : "Verify at nta.com.na"}
              </span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <span className="text-xs text-[var(--muted)]">
              {af ? "Nie belastingadvies nie." : "Informational only. Not tax advice."}
            </span>
          </div>
        </article>

        {/* Tool 2: Pre-Commit Readiness Checklist */}
        <article className="tool-card flex flex-col justify-between gap-8" data-reveal>
          <div className="grid gap-6">
            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <p className="kicker">
                  <span className="kicker-rule" aria-hidden="true" />
                  <span>{af ? "Besluitgereedheid" : "Decision readiness"}</span>
                </p>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--maroon)] tnum">
                  {readiness.completed} / {readiness.total}
                </span>
              </div>
              <h3 className="h-sub">
                {af
                  ? "Kontrolelys voor jy aanstel"
                  : "Readiness checklist"}
              </h3>
              <p className="text-[var(--ink)] text-base leading-relaxed">
                {af
                  ? "Merk af wat reeds op skrif bevestig is."
                  : "Check what is already confirmed in writing."}
              </p>

              {/* Live maroon progress bar */}
              <div
                className="readiness-progress-track mt-1"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={af ? "Gereedheidsvordering" : "Readiness progress"}
              >
                <div
                  className="readiness-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <ul className="grid gap-3">
              {READINESS_CHECK_IDS.map((id) => {
                const isChecked = checkedItems.includes(id);
                const copy = checklistCopy[id];
                return (
                  <li key={id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleCheck(id)}
                      className={`checklist-btn w-full text-left flex items-start gap-3 cursor-pointer ${
                        isChecked ? "is-checked" : ""
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`checklist-box mt-0.5 shrink-0 flex items-center justify-center ${
                          isChecked ? "is-checked" : ""
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                      <span className="grid gap-0.5">
                        <span className="text-sm font-semibold text-[var(--ink)]">
                          {copy.title}
                        </span>
                        <span className="text-xs text-[var(--muted)] leading-snug">
                          {copy.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--hairline)]">
            <p className="text-sm font-medium text-[var(--ink)] max-w-[30ch]">
              {readiness.completed === readiness.total
                ? af
                  ? "Gereed vir finale hersiening."
                  : "Ready for final review."
                : readiness.recommendedInterest === "market-rd"
                ? af
                  ? "Volgende stap: Marknavorsing."
                  : "Next step: Market R&D."
                : af
                ? "Volgende stap: Die Eienaar se Lessenaars."
                : "Next step: Owner’s Desk."}
            </p>
            <AppLink
              href={`${prefix}/apply?interest=${readiness.recommendedInterest}`}
              className="btn btn--sm"
            >
              <span>
                {readiness.recommendedInterest === "market-rd"
                  ? af
                    ? "Bespreek Marknavorsing"
                    : "Scope Market R&D"
                  : af
                  ? "Versoek Eienaarslessenaar"
                  : "Request Owner’s Desk"}
              </span>
              <ArrowRight className="w-3.5 h-3.5 btn-arr" aria-hidden="true" />
            </AppLink>
          </div>
        </article>
      </div>
    </div>
  );

  if (embedded) {
    return inner;
  }

  return (
    <section
      id="tools"
      data-chapter={af ? "Gereedskap" : "Tools"}
      className="on-paper section-lg"
    >
      <div className="shell">{inner}</div>
    </section>
  );
}
