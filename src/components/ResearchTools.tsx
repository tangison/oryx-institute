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

export function ResearchTools() {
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
          title: "The decision is written in one sentence",
          detail: "You can clearly state the hire, price change or launch commitment you are evaluating.",
        },
        "unit-margin": {
          title: "Unit margin covers direct delivery cost",
          detail: "Your gross contribution per sale holds up after direct labour and variable costs.",
        },
        "cash-buffer": {
          title: "Cash timing and buffer are stress-tested",
          detail: "You have accounted for payment delays and at least three months of fixed overheads.",
        },
        "buyer-evidence": {
          title: "Paying buyer demand is verified",
          detail: "Real prospects have validated pricing and frequency—not only survey opinions.",
        },
        "compliance-check": {
          title: "Statutory thresholds are checked directly",
          detail: "Employer registration, tax and VET levy obligations are confirmed with the authorities.",
        },
      };

  return (
    <section
      id="tools"
      data-chapter={af ? "Gereedskap" : "Tools"}
      className="on-paper section-lg"
    >
      <div className="shell grid gap-10">
        <div className="max-w-3xl grid gap-3" data-reveal>
          <p className="meta">
            {af
              ? "Gratis beplanningshulpmiddels · Bereken plaaslik in jou blaaier"
              : "Free planning tools · Calculated locally in your browser"}
          </p>
          <h2 className="h-section">
            {af
              ? "Gereedskap om syfers vooraf te toets."
              : "Practical estimators before you commit cash."}
          </h2>
          <p className="measure text-[var(--ink)]">
            {af
              ? "Geen aanmelding nie en geen data verlaat jou toestel nie. Bereken die Namibiese VET-opleidingsheffing volgens die NTA se gepubliseerde reël, of toets jou gereedheid voordat jy aanstel of uitbrei."
              : "No account required and zero inputs leave your browser. Estimate Namibia's statutory VET Training Levy using NTA's published rule, or check decision readiness before hiring or expanding."}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-stretch">
          {/* Tool 1: VET Training Levy Estimator */}
          <article className="panel p-7 md:p-9 flex flex-col justify-between gap-6">
            <div className="grid gap-5">
              <div className="grid gap-1.5">
                <p className="meta">
                  {af ? "Gegrond op Navorsingsnota 3" : "Based on Research Note 3"}
                </p>
                <h3 className="h-sub">
                  {af
                    ? "Namibiese VET-opleidingsheffing-beramer"
                    : "Namibia VET Training Levy Estimator"}
                </h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Werkgewers met 'n beraamde of werklike jaarlikse betaalstaat van N$1,000,000 of meer betaal 1% as opleidingsheffing aan die Nasionale Opleidingsfonds."
                    : "Employers with an actual or estimated annual payroll of N$1,000,000 or more pay 1% toward the National Training Fund."}
                </p>
              </div>

              <div className="grid gap-3">
                <label
                  htmlFor="vet-payroll-input"
                  className="text-sm font-semibold text-[var(--ink)]"
                >
                  {af ? "Jaarlikse betaalstaat (NAD)" : "Estimated annual payroll (NAD)"}
                </label>
                <input
                  id="vet-payroll-input"
                  type="text"
                  inputMode="decimal"
                  value={payrollInput}
                  onChange={(e) => setPayrollInput(e.target.value)}
                  placeholder="1200000"
                  className="w-full min-h-[2.75rem] px-3.5 py-2.5 bg-[var(--paper)] border border-[var(--glass-border-strong)] text-[var(--ink)] text-base tnum focus-visible:outline-2 focus-visible:outline-[var(--focus)]"
                />
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setPayrollInput(preset.value)}
                      className={
                        payrollInput === preset.value
                          ? "btn btn--sm"
                          : "btn btn--outline btn--sm"
                      }
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                aria-live="polite"
                className="p-5 bg-[var(--paper-2)] border border-[var(--rule)] grid gap-4 sm:grid-cols-2"
              >
                <div className="grid gap-1">
                  <span className="meta">
                    {af ? "Beraamde jaarlikse heffing" : "Estimated annual levy"}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[var(--ink)] tnum">
                    {formatNad(estimate.annualLevyNad)}
                  </span>
                </div>
                <div className="grid gap-1">
                  <span className="meta">
                    {af ? "Beraamde maandelikse betaling" : "Estimated monthly payment"}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[var(--maroon-ink)] tnum">
                    {formatNad(estimate.monthlyLevyNad)}
                  </span>
                </div>
                <p className="sm:col-span-2 text-xs text-[var(--ink)] leading-relaxed border-t border-[var(--rule)] pt-3">
                  {estimate.isAboveThreshold
                    ? af
                      ? `Bo die drempel van ${formatNad(VET_LEVY_THRESHOLD_NAD)} (${estimate.ratePercent}% koers). Bevestig presiese definisies van betaalstaat en indieningsdatums direk by die NTA.`
                      : `Above the ${formatNad(VET_LEVY_THRESHOLD_NAD)} threshold (${estimate.ratePercent}% rate). Confirm exact payroll definitions and filing dates directly with the NTA.`
                    : af
                    ? `${formatNad(estimate.distanceToThresholdNad)} onder die verpligte drempel van ${formatNad(VET_LEVY_THRESHOLD_NAD)}. Beraamde verpligte heffing is N$ 0.`
                    : `${formatNad(estimate.distanceToThresholdNad)} below the mandatory ${formatNad(VET_LEVY_THRESHOLD_NAD)} threshold. Estimated mandatory levy is N$ 0.`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--rule)]">
              <a
                href="https://www.nta.com.na/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-type text-xs font-medium inline-flex items-center gap-1.5"
              >
                <span>
                  {af ? "Bevestig reëls by NTA (nta.com.na)" : "Verify rules at NTA (nta.com.na)"}
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <span className="text-xs text-[var(--muted)]">
                {af ? "Slegs ter inligting; nie belastingadvies nie." : "Informational only; not tax advice."}
              </span>
            </div>
          </article>

          {/* Tool 2: Pre-Commit Readiness Checklist */}
          <article className="panel p-7 md:p-9 flex flex-col justify-between gap-6">
            <div className="grid gap-5">
              <div className="grid gap-1.5">
                <div className="flex items-center justify-between gap-3">
                  <p className="meta">
                    {af ? "Besluitgereedheid" : "Decision readiness"}
                  </p>
                  <span className="text-xs font-semibold text-[var(--maroon-ink)] tnum">
                    {readiness.completed}/{readiness.total} ({readiness.percent}%)
                  </span>
                </div>
                <h3 className="h-sub">
                  {af
                    ? "Kontrolelys voor aanstelling of bekendstelling"
                    : "Pre-hire & launch readiness checklist"}
                </h3>
                <p className="text-sm text-[var(--ink)] leading-relaxed">
                  {af
                    ? "Merk af wat reeds skriftelik bevestig is voordat jy personeel aanstel of kapitaal spandeer."
                    : "Check what is already documented in writing before committing payroll or capital."}
                </p>
              </div>

              <ul className="grid gap-2.5">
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
                        className={`w-full text-left p-3.5 border transition-colors flex items-start gap-3 cursor-pointer ${
                          isChecked
                            ? "bg-[var(--sage-tint)] border-[var(--sage)]"
                            : "bg-[var(--paper-2)] border-[var(--rule)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 shrink-0 border flex items-center justify-center ${
                            isChecked
                              ? "bg-[var(--sage)] border-[var(--sage)] text-white"
                              : "border-[var(--ink-40)] bg-[var(--paper)]"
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

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--rule)]">
              <p className="text-xs text-[var(--ink)] max-w-[30ch]">
                {readiness.completed === readiness.total
                  ? af
                    ? "Sterk basis gereed vir 'n finale hersiening."
                    : "Strong baseline documented and ready for final review."
                  : readiness.recommendedInterest === "market-rd"
                  ? af
                    ? "Volgende stap: bevestig koopvraag deur Marknavorsing."
                    : "Suggested next step: verify buyer demand via Market R&D."
                  : af
                  ? "Volgende stap: hersien syfers een-tot-een by Die Eienaar se Lessenaars."
                  : "Suggested next step: review gaps at the Owner's Desk."}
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
                    : "Request Owner's Desk"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </AppLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
