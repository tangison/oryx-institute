# Impeccable Technical Audit — Oryx Institute

**Date:** 29 November 2026  
**Target:** Whole public website  
**Scope:** English and Afrikaans public routes, shared site chrome, and `src/app/globals.css`.  
**Mode:** Report-only. No audit fixes were made.

## Audit Health Score

| # | Dimension | Score | Key finding |
|---|---|---:|---|
| 1 | Accessibility | 3/4 | One WCAG 2.5.3 label-in-name mismatch on the Afrikaans home page CTA. |
| 2 | Performance | 3/4 | Source uses targeted motion and responsive page styling; no Web Vitals/Lighthouse data was available in this pass. |
| 3 | Theming | 3/4 | A strong CSS-variable system is in use; one literal brand color remains in the shared stylesheet. |
| 4 | Responsive Design | 3/4 | No document-width overflow across 222 route/viewport combinations; touch-target and physical-device interaction checks remain open. |
| 5 | Implementation Integrity | 3/4 | Product-specific, coherent design language; the Impeccable detector could not run, and the large stylesheet has repeated selector overrides worth a careful future cleanup. |
| **Total** | | **15/20** | **Good — address the weak dimensions** |

Scores are technical audit judgments, not a compliance certification or a performance benchmark. They reflect evidence gathered in this run and are limited by the checks listed below.

## Implementation Integrity Verdict

**Pass, with a tooling caveat.** The inspected pages express a coherent Oryx-specific system: the project design notes define the intended look, and the implementation consistently uses a restrained paper/ink palette, display/body type roles, fine rules, square panels, and editorial layouts. `src/app/globals.css` contains 532 design-token references and only one hex color literal. Route templates and visible page content are specific to the institute rather than generic placeholder UI.

The bundled Impeccable detector did **not** run. Its engine download failed earlier in this session with an SSL connection error, so this verdict is based on source inspection, Scrapling extraction, browser checks, and representative screenshots—not detector output. Repeated selectors in the long global stylesheet are not all defects: many are breakpoint or reduced-motion overrides. They are a maintainability signal, not evidence of a rendered failure.

## Executive Summary

- **Audit Health Score:** 15/20 — Good.
- **Findings:** P0 0 · P1 1 · P2 0 · P3 2.
- **Most important:** the Afrikaans homepage research CTA has an accessible name that runs two phrases together and fails axe's `label-content-name-mismatch` rule at both tested widths.
- **CSS:** responsive behavior was stable in the tested widths. The global stylesheet is 3,442 lines / 553 CSS rules; 50 selector strings recur in more than one rule. This deserves deliberate organization, but many repeats are responsive overrides and no document overflow was found.
- **Next:** correct the Afrikaans CTA name, then review CSS ownership/overrides incrementally. Do not bulk-rewrite the stylesheet based on line count alone.

## Detailed Findings by Severity

### P1 — Afrikaans homepage CTA accessible name does not match visible text

- **Location:** `src/app/[lang]/(site)/page.tsx:305`, homepage research-card link; rendered at `/af/`.
- **Category:** Accessibility.
- **Evidence:** the generated visible label is “Lees die navorsing”, while the `aria-label` concatenates the card name without a separator (`Lees die navorsingNavorsing`). Axe reported `label-content-name-mismatch` at both 390 px and 1440 px. The issue was one element repeated across those viewport checks.
- **Impact:** speech-input users may be unable to invoke the link using the visible phrase, and assistive technology receives a malformed/duplicated name.
- **WCAG:** 2.5.3 Label in Name (Level A; required for WCAG 2.1/2.2 AA conformance). This is a narrow, non-blocking defect, but a direct criterion failure.
- **Recommendation:** ensure the accessible name contains the complete visible phrase as a distinct phrase; preferably remove the redundant `aria-label` if the link text already communicates its destination, or join the accessible label and destination name with an explicit separator.
- **Suggested command:** `$impeccable harden`.

### P3 — Global stylesheet has a large, repeated cascade surface

- **Location:** `src/app/globals.css` (3,442 lines; 553 rules; 496 distinct selector strings; 50 selector strings recur across rules). Examples include `.reading-page__grid` at lines 2529 and 2812 and `.research-hero__title` at lines 3229 and 3424.
- **Category:** Implementation Integrity / CSS maintainability.
- **Impact:** page-specific and breakpoint overrides are harder to trace, increasing the chance a future spacing or typography edit unintentionally changes another state. This audit did not find a specific broken cascade caused by these repeats; many are intentional media-query overrides.
- **WCAG/Standard:** Not applicable.
- **Recommendation:** in a separate, behavior-preserving maintenance pass, map selectors to page/component ownership and consolidate only verified duplicate declarations. Keep responsive and reduced-motion behavior explicit; run the existing multi-width check after each small batch.
- **Suggested command:** `$impeccable distill`.

### P3 — One literal brand color bypasses the token palette

- **Location:** `src/app/globals.css:2149`, `.corner-spa-lockup-cjk` (`color: #71111F`).
- **Category:** Theming.
- **Impact:** a later palette adjustment can leave this lockup out of sync with the rest of the interface. The rest of the inspected stylesheet uses CSS variables extensively; the 29 `rgb()`/`rgba()` occurrences appear to be mostly opacity treatments for scrims, rules, and shadows rather than arbitrary text colors.
- **WCAG/Standard:** Not applicable; no contrast failure is asserted from this source finding.
- **Recommendation:** confirm the intended token, then replace the literal with that existing token if it is the same brand color.
- **Suggested command:** `$impeccable colorize`.

## Patterns & Systemic Issues

- **Positive system pattern:** tokens are widely used (`532` `var(--…)` references), and the CSS is sectioned with page/component labels. One literal color is an isolated drift, not evidence that the theme is generally unmanaged.
- **Cascade organization:** the file holds both shared primitives and route-specific styles. Repeated selector strings often correspond to responsive states; do not mechanically deduplicate without comparing computed styles at each breakpoint.
- **Responsive result:** no document-level horizontal overflow was detected at 320, 390, 768, 1024, 1280, or 1440 CSS px for the 37 checked routes.
- **No unsupported performance verdict:** this pass did not capture Core Web Vitals, Lighthouse scores, real-user data, or a production network waterfall.

## Positive Findings

- Scrapling 0.5.1 fetched and extracted all **37 English/Afrikaans route bodies** from the local preview; every fetch returned HTTP 200.
- Browser route/layout sweep covered **222 route × viewport combinations** (37 routes × 6 widths): all returned HTTP 200, no page errors were recorded, and no document-width overflow was found.
- Axe scanned **74 route × viewport combinations** (the same 37 routes at 390 px and 1440 px). It reported one unique issue, the Afrikaans homepage accessible-name mismatch described above.
- No missing `alt` attributes were found by the route DOM scan.
- Representative screenshots were reviewed for the homepage, FAQ, Brand, and Afrikaans homepage at mobile widths; the layout remained legible with clear section spacing. These spot checks do not replace human review of every route at every width.
- Reduced-motion handling, visible focus styling, semantic links/buttons, responsive image/layout rules, and a shared token palette are present in source.
- `npm test` passed (1 test); `npm run lint` passed.

## Coverage and Limitations

- Routes: all 37 public English/Afrikaans routes returned by the local preview, including the standalone Corner Spa route.
- Scrapling: CLI `extract get` with `--ai-targeted` and `body` selection; saved route snapshots only in `/tmp` for inspection, not in the repository.
- Browser: local Chromium via Playwright. Responsive checks measured the document at six viewport widths; axe used WCAG 2.1 A/AA tags at 390 and 1440 px.
- The single axe result is an automated finding, not a complete accessibility audit. Keyboard, screen-reader, color-contrast validation, 200% zoom, real touch-device behavior, and text-size enlargement were not performed in this pass.
- The Impeccable context launcher and bundled detector could not acquire their engine because the earlier download failed with `SSL_ERROR_SYSCALL` to `release-assets.githubusercontent.com`. Project context was read directly from `README.md`, `docs/WEBSITE.md`, and `docs/DESIGN.md`; detector findings are unavailable.
- No changes were made to source code under this report-only audit. The pre-existing CSS edits on the active branch remain separate.

## Recommended Actions

1. **[P1] `$impeccable harden`** — correct the Afrikaans homepage research CTA's accessible name, then rerun axe on both locales and widths.
2. **[P3] `$impeccable distill`** — map global CSS ownership and repeated selectors before any consolidation; retain intentional breakpoint and reduced-motion overrides.
3. **[P3] `$impeccable colorize`** — verify and tokenise the Corner Spa lockup's lone literal brand color.
4. **`$impeccable polish`** — final regression pass after any approved fixes.
