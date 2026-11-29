# Website

## Sitemap

The current public site is bilingual and uses contextual next steps rather than one forced sitewide conversion action.

| Route group | Purpose | Primary action | Transitional action |
|---|---|---|---|
| Home | State the institute, its current work and its evidence-led position. | Enquire about current work. | Understand current status. |
| About | Explain the institutional model without presenting named leadership. | Read research or current work. | Write to the office. |
| Research and Research Notes | Publish evidence-led work. | Read Research Notes. | Enquire about relevant current work. |
| Practice | Describe currently available business counselling and market research. | Enquire with the Oryx office. | Read the FAQ. |
| Ventures and Corner Spa | State confirmed venture activity accurately. | View confirmed venture information. | Contact Oryx where relevant. |
| Institutional Status | State the current regulatory disclosure. | Understand the disclosure. | Read the dated Register. |
| Register | Record confirmed public institutional facts. | Inspect the dated record. | Read current Institutional Status. |
| Links and Contact | Collect approved public contact and social routes. | Choose an official office channel. | Open the Link Hub or enquiry route. |
| FAQ | Resolve factual questions about current work and status. | Find the relevant factual answer. | Contact the office. |
| Brand, Blog and legal pages | Complete the stated information task. | Complete the information task. | Take a contextual route only where relevant. |

## Page briefs

### / (home)

- **Purpose and primary conversion action:** Orient a new visitor, distinguish current work from future learning and make a factual office enquiry available.
- **Message:** A new polytechnic for Namibia with research, practice and operating ventures; it is working toward NTA training-provider registration and is not registered or accredited.
- **CTA:** Direct: enquire about current work. Transitional: understand current status or read the work.
- **Copy blocks:** Hero, institutional method, current work, research, ventures, Register and office close.

### /status

- **Purpose and primary conversion action:** State the current regulatory position plainly.
- **Message:** Status is dated and authoritative for the present disclosure; the Register is the history of confirmed facts.
- **CTA:** Direct: read the Register. Transitional: contact Oryx with a factual question.
- **Copy blocks:** Current position, non-claims, regulatory route, disclosed technical relationship and factual routes onward.

### /links and /contact

- **Purpose and primary conversion action:** Help a visitor select an approved public office route without uncertainty or copied links.
- **Message:** Official contacts and channels are collected in one place.
- **CTA:** Direct: use email, telephone, WhatsApp or the enquiry route. Transitional: open the relevant current-work or status page.
- **Copy blocks:** Direct contact, current work, institutional routes, official social channels and public particulars.

### /research, /practice and /ventures

- **Purpose and primary conversion action:** Let a visitor either inspect evidence, enquire about confirmed current work or understand a confirmed operating venture.
- **Message:** Each route describes only what Oryx can state now.
- **CTA:** Route-specific as listed in the Sitemap table.
- **Copy blocks:** Evidence or current-work explanation, supporting record and a factual next step.

## Time-bound recruitment campaigns

The campaign closing instant is maintained once in `src/lib/careers.ts` as `recruitment.closesAt`. `isRecruitmentOpen()` is the shared gate for application links, application forms, role-page indexing, the sitemap, on-site search and the Markdown shelf. After the deadline, the careers page becomes an archive notice, detail pages are noindex and contain no application handoff, and role URLs disappear from discoverability feeds. The sitemap and Markdown shelf revalidate every 60 seconds.

Before publishing another campaign, confirm the approved closing instant and notice content, then test both sides of the deadline with `npm test`. Update the campaign copy and dates together; do not extend or reopen a campaign based only on a code change without confirming the public recruitment decision.

## Editorial standard

All public-facing writing follows [the editorial standard](./editorial-style.md). It requires source-led, specific claims; direct, varied prose; sentence-case headings; and an independent review of the English and Afrikaans factual claims. It also protects required regulatory disclosures and approved brand lines from cosmetic rewrites.

## Conversion elements

The O/CO framework remains intentionally incomplete. No visitor language, office-enquiry analysis, survey evidence or verified behavioural data was supplied. Do not fill this table with assumed objections or invented counters.

| Objection category | Evidence | Current factual counter | Placement | Status |
|---|---|---|---|---|
| Trust | Not researched | Dated Status disclosure, Register entries, research notes and approved public contacts. | Existing relevant routes | Evidence needed |
| Price | Not researched | No public fee or price claim is available. | Do not introduce a counter. | Evidence needed |
| Fit | Not researched | Current work is explicitly bounded to business counselling and market research. | Practice and enquiry routes | Evidence needed |
| Timing | Not researched | No intake, start date or urgency claim is available. | Do not introduce a counter. | Evidence needed |
| Effort | Not researched | A direct public office route exists. | Contact, Links and enquiry routes | Evidence needed |

## Audit findings

| Issue | Severity (0-4) | Fix | Status |
|---|---:|---|---|
| There is no verified route-volume or handoff baseline. | 4 | Decide whether to collect privacy-compatible aggregate measurement and define an office-side outcome. | Awaiting evidence |
| There is no consent-based source of visitor or office-enquiry language. | 4 | Collect a small, approved qualitative sample before writing objection-led conversion copy. | Awaiting evidence |
| The sitewide action model was not previously documented by route. | 2 | Use the contextual action map in this document for future audits and changes. | Documented |
| Visual polish is a user concern but has no visitor evidence behind it yet. | 2 | Address in later UX and visual phases as a qualitative review, not a conversion claim. | Deferred to Phases 2 and 3 |

## Lead capture

The public site does not use a lead magnet, account, quiz or advertising tracker. The supported handoff is an approved public contact route or the enquiry composer. Any future lead-capture mechanism requires a separate privacy, factual-status and user-value review before implementation.
