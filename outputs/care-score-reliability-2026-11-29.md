# What can applicants rely on in the Care Score?

**Decision brief for Carefolio and RemoteShe · 29 November 2026**

## Recommendation

Lead with the answer to the applicant’s question: **“What does this employer document for someone hired where I live, and what still needs checking?”** Put the employing entity, country, material terms, eligibility, source and review date together. Show the strongest local finding even when the rest of the review is incomplete. Reserve the point calculation for people who open the methodology or evidence breakdown. Retire public employer-quality tiers and score-first ordering until comparisons can be defended. The current data cannot support a probability of workplace risk.

## What we checked and found

We recalculated all 59 public employer scores against all 16 weights, reviewed the separate 60-record feature branch, traced claims through the Carefolio directory and RemoteShe search and alerts, and checked GitLab’s US, French and Irish handbooks against selected public sources. The arithmetic reproduced for every live record. This was a dataset and product audit with targeted policy checks, rather than an independent re-verification of every employer handbook. [Versioned scoring rules](https://github.com/tropicgirlie/carefolio/blob/bc4f73d/src/lib/care-score/spec.ts) · [Production records used for the audit](https://github.com/tropicgirlie/carefolio/blob/bc4f73d/public/carefolio-index-feed.json)

- **716 of 944 findings were unresolved.** The median employer had 13 of 16 unresolved. No live employer had all 16 resolved. The other 72 research-pending employers are outside this denominator.
- **58 of 59 employers showed 100% source coverage of awarded points.** The denominator is the points already awarded. That percentage can appear alongside a largely incomplete review. Replace it in applicant copy with two explicit counts or statements about verified findings and unresolved questions.
- **All 228 confirmed findings used a placeholder in the employee-type field.** An individual source or note can still specify eligibility. The structured value alone cannot confirm a full-time employee, contractor or particular vacancy qualifies.
- **Evidence quality varies within “unknown.”** Seventeen findings recorded documented minimums, and four employee-reported findings also earned points while unresolved. Preserve a verified minimum as “at least X” when its scope is established. Label employee accounts separately. No live finding had the structured status “unavailable.”
- **Employer order was sensitive to missing information.** Holding awarded points fixed and allowing each unresolved signal to earn its remaining possible weight, none of the 1,711 employer pairs had a strictly guaranteed ordering. This extreme scenario measures how much the evidence leaves open. It assigns no probability to the missing benefits. Only one live employer exceeded 60, even though 59 appeared in the directory. [Method and reproduction notes](./care-score-reliability-2026-11-29.provenance.md) · [OECD/JRC guidance on composite indicators](https://www.oecd.org/content/dam/oecd/en/publications/reports/2008/08/handbook-on-constructing-composite-indicators-methodology-and-user-guide_g1gh9301/9789264043466-en.pdf)

## All 16 signals

“Confirmed” counts live records with that structured evidence status, out of 59. A zero in this column describes Carefolio’s evidence. The last column defines the information an applicant needs before a claim can inform a decision. Benefits, employer practices and workforce statistics should have distinct labels.

| Signal | Maximum points | Confirmed records | What to show or verify |
| --- | ---: | ---: | --- |
| Maternity leave | 12 | 25 | Paid weeks, pay rate by phase, cap, eligibility and employer enhancement above applicable entitlements. |
| Paternity leave | 8 | 28 | Who qualifies, including adoptive or non-birth parents where documented. Spell out overlapping leave. |
| IVF coverage | 9 | 3 | Named plan, covered treatment, cost sharing and limits. A referral service alone establishes access to advice. |
| Broader fertility support | 6 | 13 | Identify the funded service beyond IVF and any lifetime cap shared across treatments. |
| Menopause support | 5 | 12 | Describe the actual accommodation, paid time or clinical service. Identify accreditation separately. |
| Menstrual leave | 3 | 0 | Check paid status, available days and local statutory rights before attributing extra leave to the employer. |
| Childcare support | 7 | 16 | Specify backup care, subsidy or onsite care, including age, location, cost and usage limits where available. |
| Caregiver leave | 5 | 15 | Paid days or weeks, covered relatives, qualifying situations and interaction with sick or statutory leave. |
| Adoption support | 5 | 14 | Identify financial reimbursement and its cap separately from parental time off. |
| Return-to-work program | 5 | 3 | Distinguish a currently open career-break returnship from support for employees returning from leave. |
| Women in leadership | 8 | 1 | Show the population, leadership level, geography, denominator and reporting year as workforce context. |
| Equal-pay audit | 7 | 0 | Give the audit scope, period, auditor and findings. Publishing a pay-gap figure alone cannot establish equal pay. |
| Pay transparency | 6 | 13 | On a vacancy, show its salary range, currency, period and location. An employer practice requires separate scope. |
| Health insurance | 5 | 42 | Describe eligibility, premium contribution, covered dependents and local baseline. Premiums and medical bills are distinct costs. |
| Mental health | 5 | 25 | Name the support, such as funded therapy, a stipend or counselling sessions, with cost and limits. |
| Learning budget | 4 | 18 | State the amount, eligible expenses, approval requirements and repayment conditions where documented. |

## What the applicant should actually see

**GitLab Ireland Ltd · Maternity leave**

**Up to 16 weeks at full salary**, including the applicable state benefit, according to the Irish entity handbook. **Eligibility for this vacancy still needs confirmation.** Checked 29 November 2026. The handbook lists an older state weekly rate. The Department of Social Protection gives €299 for eligible full-rate recipients in 2026. Link to the government for the current rate. A local Care Score can remain pending while this policy is useful. [GitLab Ireland handbook](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/gitlab-ireland-ltd/) · [Irish Maternity Benefit](https://www.gov.ie/en/department-of-social-protection/services/maternity-benefit/)

**GitLab France S.A.S. · Medical coverage**

The French handbook says the employer pays the employee’s full medical premium from hire and 66% of eligible dependent premiums. The paternity section describes both a 28-day leave period and a 16-week salary supplement. Withhold a definitive paid-duration claim until those terms are reconciled. [GitLab France handbook](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/france-sas/) · [French statutory baseline](https://entreprendre.service-public.gouv.fr/vosdroits/F33754)

**GitLab Inc. · US parental leave**

The US handbook documents 16 weeks at full pay for eligible new parents, including applicable state payments. In the live feed GitLab had 27 points. The feature branch gives the US review 34 after documenting backup childcare and gives the French review five documented health-insurance points. The change in US points records newly verified evidence. It does not establish that GitLab introduced childcare on the review date. [GitLab US leave handbook](https://handbook.gitlab.com/handbook/people-policies/leave-of-absence/us/) · [GitLab caregiving handbook](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/#vivvi-caregiving-benefits)

## Product decisions and release checks

1. **Show policy facts first.** A country match can identify a relevant handbook. An exact role match requires the correct employing entity and worker group, with qualifying conditions visible. A vacancy with an unknown entity can display a conditional example. An unresolved benefit should say “Not yet verified.” An explicit exclusion needs its own source.
2. **Give evidence quality an honest denominator.** Report, for example, “5 of 16 signals resolved” with the review date. In the detailed breakdown identify employer-confirmed findings, documented minimums, employee accounts and unresolved findings. Keep the Public Benefits Guide badge as credit for transparency, worth zero points.
3. **Make the same promise everywhere.** Search, job detail, email alerts, directory filters, mobile and shared previews must agree about scope. A French GitLab role must never match a 16-week requirement from a US policy. For Eurofins Ireland, 21 of 23 live points come from an employee account and two from group leadership statistics. Neither establishes a published local maternity policy. Keep those contexts available in the evidence detail. [Eurofins snapshot](https://github.com/tropicgirlie/carefolio/blob/bc4f73d/src/data/company-research.json)
4. **Trial full-pay recognition in Carefolio.** Show weeks and replacement rate immediately where verified. Model staged or capped pay, the state contribution and the employer top-up separately. Pilot a pay-sensitive split within maternity’s existing 12 points against the 37 published records with a positive maternity duration. An unknown pay rate remains unknown. Test candidate understanding and ranking sensitivity before selecting a new weight. [Paid-leave analysis](../docs/paid-leave-scoring.md) · [OECD leave comparison](https://www.oecd.org/content/dam/oecd/en/data/datasets/family-database/pf2_1_parental_leave_systems.pdf)
5. **Make corrections observable.** Carefolio should record the issuer and a supporting passage for each claim, alongside the policy effective date, review date, material change and correction history. A working URL alone establishes neither eligibility nor independence. Record whether a change came from new evidence, an amended benefit or a new formula. On a source conflict, keep the supported terms visible and mark the disputed term unresolved. RemoteShe should consume that state, including withdrawals.
6. **Require an applicant test before restoring rankings.** Give people a vacancy and ask them to identify the employing entity, the paid benefit, who qualifies and what remains uncertain. Also ask which employer is better when one has more missing evidence. Test full-time, part-time, contractor, multi-country, unknown-entity, missing, conflicting and employee-only examples. An exact-match test must produce zero false entitlements in these fixtures. A successful comprehension test should show applicants can identify both the benefit and the limit of the claim.

**Immediate outcome.** The feature-branch fixes address a French job alert borrowing US maternity evidence, a directory filter admitting report-only or group-wide evidence, and a misleading listing-threshold message. The larger change to public rankings remains a product recommendation. This audit proposes no change to the live 100-point formula.
