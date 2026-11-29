# Company research log

## Eurofins Ireland — 25 September 2026

Status: scope clarification needed; no additional points awarded.

The employee clarified that their organisation is Eurofins under Gilles, not
Biomnis. Research should focus on the group organisation in Ireland. Its exact
legal entity and applicable policy terms are not yet established. The existing `eurofins-ireland`
record instead links to Eurofins Food Testing Ireland. The local 21-point
result remains employee-reported and provisional: maternity 6, paternity 6,
mental health 5, learning 4. Do not present it as an independently verified
group-wide result or replace the employee's report with another entity's perks.

Sources checked:

- [Food Testing Ireland 2025 pay-gap report](https://cdnmedia.eurofins.com/european-west/media/afadqia4/gender-pay-gap-report_ie-2025.pdf): contains pay quartiles and plans to support women returning from leave. It does not establish an audited equal-pay review, public salary bands, VP-level female representation or a formal returnship. Its upper-pay-quartile proportion must not be substituted for senior leadership. No points added.
- [Biomnis Ireland Account Manager](https://jobs.smartrecruiters.com/Eurofins/744000143051708-account-manager): advertises health insurance, an EAP and higher education support at Sandyford. This is a different named entity; no benefits transferred to the current record.
- [Laboratory Technician](https://jobs.smartrecruiters.com/Eurofins/744000150947689): references UK legislation and UKAS. Its enhanced leave and cash-plan benefits cannot establish Ireland entitlements.
- [HR and L&D Administrator](https://jobs.smartrecruiters.com/Eurofins/744000137478709-hr-and-l-d-administrator): Wolverhampton role; excluded from Ireland scoring.
- Existing Food Testing location page returned 403 through the research browser. No new claims derived from it.

Integration checks:

- Live Carefolio feed returned HTTP 200, formula 1.1.0, generated 10 September 2026, Eurofins score 4 with unknown leave durations.
- Live RemoteShe Worker `/api/companies/eurofins-ireland` also returned HTTP 200 and score 4. The website host's `/api` URL is not the API endpoint; the configured Worker is `https://remoteshe-worker.luanagbc.workers.dev`.
- Executed RemoteShe's actual `getCarefolioIndex` and `applyCarefolioIndex` against the local Carefolio feed with mocked network and KV. Confirmed import changed 4 to 21, retained both 12-week leave inputs and employee-reported status. This is an integration test, not a production refresh.

Next: establish the exact Ireland legal employer and source its policy terms.
Update and publish Carefolio first, then verify RemoteShe's live Worker returns
the same score and inputs after its five-minute cache becomes eligible to refresh.
Do not separately hard-code a higher score in RemoteShe.


### Group-level follow-up — 25 September 2026

Resolved the requested research scope to Eurofins group organisation in Ireland
(not Biomnis). Kept the stable ID `eurofins-ireland` for consumer compatibility,
renamed the record to make this scope visible, and removed Food Testing links
from the active source register. Historical Food Testing findings above are not
used to score this group-staff record.

The [official 2025 ESG report](https://cdnmedia.eurofins.com/eurofins-us/media/dzxfkwto/eurofins-esg-report_fy25-final.pdf),
page 124, Table 38, reports 8% women in Senior Leadership (GOC including CEO
and Regional Business Line Leaders) for 2025, with 96% scope coverage. This
adds 2 points. The 48% across all leadership levels and 44% board figure are
not substituted for the senior-leadership signal. The governance metric is
explicitly labelled global, while the employee benefit report is Ireland-scoped.

The [2022 official group directory](https://cdnmedia.eurofins.com/corporate-eurofins/media/12158653/gd2022.pdf),
page 228, identifies Eurofins Scientific Services (Ireland) Limited as the
Ireland Group Service Centre. This is historical organisational context, not
proof of current benefit entitlements.

Updated calculated result: 23/100 (12-week maternity 6, 12-week paternity 6,
mental health 5, learning 4, group senior leadership 2). Benefit inputs remain
employee-reported. No independently sourced Ireland paid-leave durations,
formal returnship, audited equal-pay report, salary bands or additional health
benefits were established in this check. No further points awarded.

## Scheduled batch — 25 September 2026, 08:01 UTC

Six queued companies checked. Changes are LOCAL ONLY, pending publication.
No commit, push, deployment or RemoteShe changes performed. No scoring formula
changes. Unconfirmed false/null inputs remain unknown rather than established
absence. Revisit unresolved companies on or after 25 October 2026 unless new
evidence arrives.

### Medtronic (Galway) — 5/100, newly publishable locally

- https://www.medtronic.com/en-ie/our-company/careers/culture.html
- https://news.medtronic.com/paid-leave-gives-new-dad-needed-time-newsroom
- https://www.medtronic.com/en-ie/contact-us.html

Ireland/Europe careers information describes paid family care leave; the
employer newsroom explicitly confirms global eligibility and caring for older
parents. Awarded caregiver_leave=true (5 points). Galway identity checked via
employer contact page. Eligibility conditions still apply. Kept parental weeks
unknown: US durations in the newsroom article cannot be applied to Ireland.
The basic assistance/referral description does not establish an enhanced
mental-health budget. Other 15 signals remain unconfirmed; no assumption of
absence or no benefits. Replaced active source list with scoped reviewed sources.

### Webflow — two corrected inputs; remains unpublished

- https://webflow.com/company/careers

Employer states 12 paid weeks for all parents plus at least six for birthing
parents: changed maternity from 12 to 18. Explicit menopause care supports
menopause_support=true. Health cover and 20 annual therapy/coaching sessions
corroborate those existing inputs. Stored provisional calculation changes from
37 to 45. Retained auto status: financial adoption support, fertility specifics
and the pre-existing learning budget remain unresolved. Generic family planning
language does not independently establish those claims. No promotion to feed.
Caregiver community is not paid caregiver leave. All other signals unresolved.

### Zoom (USA) — source register added; remains unpublished

- https://careers.zoom.us/benefits (United States – Salaried Employees)

Confirmed health cover for full-time staff and dependents, mental health
support, and professional-development book reimbursement. Added their source
and scope notes. Paid parental leave starts after six months but duration is
not stated; existing 11/16-week inputs cannot yet be validated. Financial
family-forming help does not specify adoption or fertility details. Re-entry
coaching alone does not establish a formal returnship. Existing provisional
36-point record retained unpublished; no new score inputs awarded.

### Payroc (Ireland) — unresolved, remains zero and unpublished

- https://payroc.com/about/
- https://payroc.tech/
- https://payroc.com/wp-content/uploads/2024/04/payroc-your-benefits-UK.pdf

Technology employer page identifies Republic of Ireland employees and flexible
work. Public text mentions learning/mentoring, but no learning budget or tuition
reimbursement. Country-tab benefit details were not exposed in extracted text.
UK benefits document cannot establish Republic of Ireland terms. None of the
16 scoring signals sufficiently established for this record. No input changes.
Next evidence: Republic of Ireland technology-team benefit schedule.

### Intercom (Ireland) — unresolved country scope, remains unpublished

- https://www.intercom.com/careers (redirects to https://fin.ai/careers)

Current employer careers page lists Dublin and other offices, health cover,
counselling, up to 26 paid birthing weeks and 6–8 non-birthing weeks. It does not
resolve Ireland-specific durations and eligibility, or existing childcare and
learning-budget inputs. Do not turn the maximum or range into a confirmed
Ireland entitlement. No inputs or name changed; auto status retained. Remaining
signals not established. Next evidence: Dublin role benefits or Ireland policy.

### Typeform (Spain) — unresolved, remains unpublished

- https://www.typeform.com/careers

Current employer page confirms company and remote-team identity but only generic
benefits/career opportunities. No policy terms support the existing 12/12 paid
leave weeks, budget and health claims for Spain in the text reviewed. No changes;
auto status retained. Next evidence: Spain-specific employer benefits page or
current Spain job listing with explicit policy details.

### Validation

Regenerated feed and sitemap: 56 public records; 75 companies still queued.
`npm run test:care-score` passed. Production bundle checked with `npx vite build`.
Eurofins remains 23 with employee-report provenance preserved.

## Full dataset research table — 25 September 2026

The user explicitly expanded the task from the scheduled six-company batch to
all companies and requested a data table, with Eurofins as the original focus.
Reviewed all 131 current records against the 16 existing signals (2,096 rows).
The local workbook is `outputs/company-audit-2026-09-25/Carefolio-company-research.xlsx`.
Detailed findings and source URLs are also retained in `combined-research.json`
and the cited `audit-summary.md` / provenance sidecar in that directory.

There are 239 company/source entries and 292 source-confirmed findings,
including documented minimum components. 81 companies have a positive
source-supported subtotal; 37 have confirmed input differences. Every company
still has unresolved details. Subtotals are evidence floors, not complete
ratings. Current inputs and calculated scores were preserved for comparison;
no app inputs or formula were changed for this full audit.

Eurofins remains 23 provisional: 21 points from the user's Ireland employee
report plus 2 from global senior-leadership data. No Biomnis, Food Testing or
Portugal benefits were transferred. Payroc's Republic of Ireland browser modal
at https://payroc.tech/ confirms free Irish Life health insurance from day one,
supporting 5 points previously missed by text-only extraction. This finding is
in the local table and has not yet been applied to the app record.

The table flags scope problems and unsupported imported defaults. It distinguishes
unknowns, explicit employee-reported absences, confirmed benefits and partial
entitlements. Six-calendar-month leave is a conservative 24-week confirmed
component, not an assertion that the whole policy is exactly 24 or 26 weeks.
Sample independent source checks covered 10 companies. All 131 original scores
matched formula calculations; live spreadsheet dependency and exported-error
checks passed. `npm run test:care-score` passed.

All results from this full audit are local and pending editorial application
and publication. No commits, pushes, deployments, external messages or
RemoteShe edits were performed. Unresolved claims were researched today;
routine repeat research should wait until 25 October 2026 unless new evidence
or an explicit user request warrants another check.

## 2026-09-25 — Apply full company audit to Carefolio and RemoteShe

Applied the completed 131-company, 16-signal review from `src/data/company-research.json`. Exact source-supported findings update the scoring inputs; minimum components cannot reduce a larger unresolved entitlement. Unknown findings remain unresolved, and employee-report provenance is retained. The formula is unchanged. Company profiles now distinguish provisional scores from the partial subtotal backed by reviewed public sources.

The regenerated Carefolio feed contains 58 published companies; 73 remain pending publication. Newly supported records include Payroc Ireland (5) and Coalition Technologies (9). Eurofins Ireland remains 23, including the employee-reported 12 weeks fully paid maternity leave. The research record contains the source URLs and eligibility notes for every finding.

Exported a generated fallback snapshot for all 131 companies to RemoteShe. RemoteShe continues to read the live Carefolio feed, rejects cached feeds older than the snapshot, and displays the research qualifications. Cross-project checks passed for all 131 scores and provenance, including stale-cache rejection; Care Score regression tests, both production builds, RemoteShe type checking and domain regressions, and the Worker deployment dry run passed. Publication proceeds Carefolio first, followed by RemoteShe.

## Scheduled batch — 25 October 2026

Repeated research for the first six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The Care Score formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 24 November 2026 unless new evidence arrives.

### Webflow — 45/100 provisional; one additional scored input verified

- https://webflow.com/company/careers
- https://webflow.com/company/careers/faq

Current employer pages reconfirm 12 paid weeks for all parents plus at least six additional paid weeks for birthing parents, menopause care, health cover and mental-health sessions. The current FAQ now explicitly states that Webflow offers learning stipends, confirming the existing learning-budget input. Financial adoption assistance and broader fertility details remain unresolved. The calculated score is unchanged because the input was already present; source-supported subtotal increases by 4 points. Remains unpublished while other awarded inputs lack sufficiently specific support.

### Intercom / Fin (Ireland) — 37/100 provisional; unresolved

- https://fin.ai/careers

The current page still identifies Dublin and lists global health cover, counselling, up to 26 fully paid weeks for birthing parents and 6–8 for non-birthing parents. It does not allocate exact durations or the existing childcare and learning claims to Ireland. No score inputs changed; remains unpublished.

### Zoom (USA) — 36/100 provisional; two additional scored inputs verified

- https://www.careers.zoom.us/benefits
- https://www.careers.zoom.us/united-states-salary

Zoom now explicitly describes financial assistance for fertility services and adoption through its family-forming benefit, confirming those existing inputs. US medical cover and professional-development book reimbursement remain confirmed. Exact US parental-leave durations are still not published. The score is unchanged because these inputs were already present; source-supported subtotal increases by 11 points. Remains unpublished.

### Typeform (Spain) — 26/100 provisional; current terms unresolved

- https://www.typeform.com/careers
- https://public-assets.typeform.com/public/terms-and-conditions/2022-einf-en.pdf

The current careers page remains generic. Typeform's official 2022 report documents a historical global policy of up to 12 fully paid weeks for primary and secondary caregivers and mental-health resources, but no current policy terms were found. Historical terms were not promoted to current verified inputs. Spain eligibility and the existing learning-budget claim remain unresolved; no score inputs changed.

### Squarespace (USA) — 47/100 provisional; unresolved details

- https://www.squarespace.com/about/careers

The current employer page reconfirms health cover, up to 20 weeks paid family leave or local equivalent, fertility and adoption benefits, and behavioral-health programs. It does not establish 20 weeks for each parent, financial adoption terms, broader fertility details, paid caregiver leave, or a learning budget. No score inputs changed; remains unpublished.

### Autodesk (USA) — 49/100 provisional; current terms reconfirmed

- https://benefits.autodesk.com/document/6
- https://benefits.autodesk.com/everyday-living/family-support
- https://benefits.autodesk.com/enrolling/benefits-for-your-lifes-journey

Current 2026 US sources reconfirm six paid parental weeks, infertility-related services, up to $10,000 annual reimbursement for eligible adoption and fertility-preservation expenses, and Parentaly leave-transition coaching. IVF-specific medical coverage was not explicit, and leave-transition coaching does not meet the formula's professional-returnship definition. Existing confirmed components remain; no score inputs changed and the record remains unpublished.

## Scheduled batch — 26 October 2026

Repeated research for the next six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 25 November 2026 unless new evidence arrives.

### Experian (Ireland) — 55/100 provisional; two additional inputs verified

- https://www.experian.com/careers/locations-teams/uk---ireland
- https://www.experian.com/diversity/our-people/

The current official UK & Ireland page reconfirms 26 fully paid maternity weeks, 12 fully paid secondary-caregiver weeks and private medical insurance. It also explicitly includes fertility treatment, an EAP and mental-health support; the global wellbeing page states free counselling. These confirm the existing broader-fertility and mental-health inputs. IVF procedures, caregiver leave, a formal returnship, audited pay reporting and a learning budget remain unresolved for Ireland. Calculated score remains 55 because the inputs were already present; source-supported subtotal increases by 11 points. Remains unpublished.

### Equinix (USA) — 35/100 provisional; unresolved

- https://careers.equinix.com/employee-experience-community-impact-and-our-wellbeing
- https://careers.equinix.com/jobs/total-rewards-intermediate-dallas-texas-united-states

Current employer pages reconfirm US health-plan eligibility, an EAP, global medical plans and tuition reimbursement. They do not establish the existing 8/8 paid leave durations, subsidized childcare, financial adoption support or enhanced mental-health spending for US employees. No inputs changed; remains unpublished.

### Liberty Mutual (USA) — 49/100 provisional; fertility support verified

- https://jobs.libertymutualgroup.com/life-at-liberty/benefits/

The current benefits page reconfirms 16 fully paid birth-parent weeks, 8 paid bonding weeks, up to $40,000 adoption reimbursement, 12 free therapy sessions, comprehensive health benefits and tuition reimbursement. It also states up to $50,000 for fertility medical costs and $25,000 for pharmacy costs, confirming broader fertility support; IVF is not named explicitly. Score is unchanged because the input was already present. Remains unpublished pending resolution of IVF and other signals.

### Contentful (Germany) — 40/100 provisional; country scope unresolved

- https://www.contentful.com/careers/

The current global careers page includes Berlin and reconfirms annual learning budgets plus generic mental-health resources. A US job advert describes a family-building wallet, but it was not transferred to Germany. Existing German leave, fertility, adoption, health and enhanced mental-health inputs remain unresolved. No score inputs changed; remains unpublished.

### Kyndryl (USA) — 27/100 provisional; paid-leave floor and health verified

- https://www.kyndryl.com/content/dam/kyndrylprogram/doc/en/2024/corporate-citizenship-report.pdf
- https://www.kyndryl.com/us/en/careers

Employer reporting confirms a global minimum of 20 paid parental-leave days and health-plan access in leading markets. Four weeks are recorded only as a minimum component for each parent; this does not replace or verify the existing 17-week US maternity claim. Current US careers describes extensive course access but not an annual budget or tuition reimbursement. The calculated score remains 27; source-supported floor increases to 12 points. Remains unpublished.

### Oscar Health (USA) — 67/100 provisional; current terms reconfirmed

- https://ir.oscarhealth.com/sec-filings/all-sec-filings/content/0001568651-26-000011/oscr-20251231.htm
- https://oscarhealth.com/careers
- https://s27.q4cdn.com/943936911/files/doc_downloads/2025/04/Oscar-Health-2024-Impact-Report.pdf

Current 2026 employer reporting and careers pages reconfirm comprehensive benefits, fertility and family-building support, mental-health care, paid leave for full-time employees and 10+ parental weeks. Public salary ranges and earlier detailed family-building evidence remain recorded. Subsidized childcare, a professional returnship and a learning budget were not newly established. No score inputs changed; remains unpublished.

## Scheduled batch — 27 October 2026

Repeated research for the next six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 26 November 2026 unless new evidence arrives.

### Samsara (USA) — 55/100 provisional; fertility support verified

- https://www.samsara.com/company/careers/benefits
- https://www.samsara.com/pdf/docs/impact-report-2024.pdf

The current US benefits page reconfirms health cover, family-planning resources, parental leave, extended mental-health support and reimbursements. Employer reporting identifies Carrot fertility and family-forming care, confirming broader fertility support. Current paid-leave durations and financial adoption or childcare terms remain unresolved. Score is unchanged because the fertility input was already present; remains unpublished.

### Linear (USA) — 26/100 provisional; health coverage verified

- https://linear.app/careers/62a4524c-75da-499e-b150-7f68ce9f2da3

A current North America-eligible role reconfirms four months of paid parental leave and country-based health coverage. Sixteen weeks remains a conservative minimum for the four-month wording. Health cover is now source-supported; the existing learning-budget input and other care signals remain unresolved. Score remains 26 and unpublished.

### Pipedrive (Estonia) — 24/100 provisional; mental-health support verified

- https://www.pipedrive.com/en/jobs/tallinn
- https://www.pipedrive.com/en/newsroom/pipedrive-awarded-mental-health-employer-laber-by-peaasi

The Tallinn page confirms the Estonia entity. A 2025 employer announcement states that certified in-house coaching is available globally to all Pipedrivers, supplemented by local health-insurance and EAP partners. This confirms enhanced mental-health support. Leave durations, comprehensive Estonia insurance and a learning budget remain unresolved. Score is unchanged and unpublished.

### Remote (Netherlands) — 48/100 provisional; mental-health support verified

- https://apply.remote.com/jobs/8c670373-d25c-4f71-8a78-52d95974f604
- https://remote.com/careers

Current employer sources reconfirm 16 paid parental weeks, learning and wellness budgets, mental-health support services and public salary bands for all Remoters. Mental-health support is now source-supported. Netherlands-specific health, fertility and paid caregiver-leave terms remain unresolved. Score is unchanged and unpublished.

### Allstate (USA) — 36/100, newly publishable locally

- https://www.allstate.jobs/job/23280915/virtual-triage-obvious-total-loss-adjuster/
- https://delivery.contenthub.allstate.com/api/public/content/2023-sustainability-report?v=67b36ebf

Current employer sources support every awarded point: 12 paid birth-parent weeks including disability, 6 paid parental weeks, a 10% childcare tuition discount, up to $5,000 adoption reimbursement, comprehensive health cover, six funded therapy sessions and up to $5,250 tuition assistance. Exact employer identity, US scope and eligibility were reviewed. Marked verified and added to the local public feed at 36/100. This is pending publication.

### Applied Materials (USA) — corrected to 50/100 provisional

- https://www.appliedmaterials.com/us/en/careers/life-at-applied.html
- https://www.appliedmaterials.com/content/dam/site/company/csr/doc/2023_Sustainability_F.pdf.coredownload.inline.pdf
- https://www.appliedmaterials.com/us/en/careers/students-early-career.html

Employer reporting confirms 12 weeks of 100% paid US Family Care Leave for newborn, adopted or foster children and for spouses, partners and extended family. It also confirms up to $10,000 adoption or surrogacy reimbursement and 50% reimbursement on up to $1,000 of family wellbeing expenses. Added caregiver leave and adoption support, corrected other-parent leave to 12 weeks, and retained 12 weeks only as a minimum birth-parent component. The calculated score rises from 38 to 50. Fertility specifics, exact VP-level representation and other signals remain unresolved, so the record stays unpublished.

## Scheduled batch — 28 October 2026

Repeated research for the next six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 27 November 2026 unless new evidence arrives.

### Broadridge (USA) — 30/100 provisional; learning budget verified

- https://www.broadridge.com/about/sustainability/people-and-communities

The current employer page reconfirms nine paid new-parent weeks, subsidised backup care, health cover and counselling. It also states that eligible regular full-time US associates can receive up to $5,250 yearly in tuition reimbursement, confirming the existing learning-budget input. The score is unchanged and the record remains unpublished.

### Ensono (USA) — 41/100 provisional; fertility support newly verified

- https://www.ensono.com/careers/principal-project-manager/
- https://www.ensono.com/wp-content/uploads/2024/04/Ensono-ESG-Apr-2024.pdf

A current US role lists a Family Forming Benefit with fertility coverage and adoption or surrogacy reimbursement, three health-plan options, education reimbursement and a public salary band. Broader fertility support is now confirmed; IVF is not named. Paid childbearing and paternal leave are listed without durations. The calculated score rises from 36 to 41; the record remains unpublished.

### Forcepoint (USA) — 24/100 provisional; unresolved

- https://www.forcepoint.com/company/work-with-us

The current global benefits page reconfirms tuition assistance up to $5,250 after eligibility requirements and a confidential TELUS Health EAP. The EAP does not publish funded therapy sessions under the Care Score rule. US paid-leave durations and other family benefits remain unresolved; no score input changed.

### GE Vernova (USA) — 46/100 provisional; current benefits reconfirmed

- https://careers.gevernova.com/environmental-leader/job/R5053973

A current US role reconfirms comprehensive health cover, confidential EAP counselling, tuition assistance, adoption assistance and paid parental leave. The page does not publish leave durations or financial adoption terms, so those inputs remain unresolved. Existing health and learning inputs are source-supported; no score input changed.

### Henry Schein (USA) — 24/100 provisional; unresolved

- https://henryschein.wd1.myworkdayjobs.com/en-US/External_Careers/job/US-Manager--Sales-Training_R134024
- https://www.henryschein.com/us-en/images/corporate/2023CSRReport.pdf

Employer reporting confirms parental-leave availability, an EAP and a family-building programme, while the current role confirms medical cover. Exact paid durations, fertility-treatment funding and current detailed eligibility are not published. No score input changed.

### Hitachi Energy (Sweden) — 37/100 provisional; current scope reconfirmed

- https://www.hitachienergy.com/se/sv/careers/open-jobs/details/JID3-221721

A current regular full-time Ludvika role reconfirms health insurance, psychological support, supplementary parental compensation and employee-development training. It does not state the paid duration, funded therapy sessions or an annual learning budget. No score input changed; remains unpublished.

## Scheduled batch — 29 October 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 28 November 2026 unless new evidence arrives.

### Motive (KeepTruckin) (USA) — 24/100 provisional; current benefits reconfirmed

- https://gomotive.com/company/careers/
- https://gomotive.com/wp-content/uploads/2023/12/Motive-2023-Impact-Report.pdf

The current careers page reconfirms US health insurance, free mental-health support and enhanced parental leave. Historical employer reporting describes 12 therapy or coaching sessions, supporting the existing mental-health input, but current leave durations remain unpublished. Development academies do not establish an individual learning budget. No score input changed.

### Labcorp (USA) — 44/100 provisional; unresolved family terms

- https://careers.labcorp.com/global/en/us-rewards-and-wellness
- https://careers.labcorp.com/global/en/job/COVAGLOBAL2617468EXTERNALENGLOBAL/Employee-Relations-Partner

Current US employer pages reconfirm medical coverage, tuition reimbursement, wellness coaching, an EAP and adoption assistance. They do not publish paid-parental durations, adoption reimbursement terms or fertility-treatment coverage. Existing health and learning inputs remain supported; no score input changed.

### TELUS Digital (Canada) — 47/100 provisional; country scope unresolved

- https://www.telusdigital.com/careers
- https://careers.telusdigital.com/search/jobs/in/country/canada

Current careers pages identify Canadian roles but do not publish a Canada-specific employee benefit schedule. Parent TELUS policies and historical global programmes were not transferred to the TELUS Digital Canada record. No score input changed.

### The Muse (USA) — 26/100 provisional; employer benefits unavailable

- https://www.themuse.com/careers
- https://themuse.zohodesk.com/portal/en/kb/articles/i-want-to-work-at-the-muse-how-do-i-apply

The employer careers URL remains unavailable. The Muse pages surfaced in search describe benefits offered by client companies rather than benefits for The Muse employees, so they were not used. No score input changed.

### ANGEHEUERT GmbH (Germany) — 15/100 provisional; entity scope unresolved

- https://angeheuert.com/
- https://jobs.angeheuert.com/jobportal/senior-manager-supply-chain-management-operations-wien

Current vacancies describe client employers and their benefits. Those claims cannot establish benefits for the recruiting company’s own employees. All scored signals remain unresolved and no input changed.

### AOE Solutions GmbH (Germany) — 24/100 provisional; learning budget reconfirmed

- https://jobs.aoe.com/de/faq
- https://jobs.aoe.com/de/job-listings/2054510

Current AOE Solutions pages reconfirm a €2,000 annual personal development budget. A current role also names OpenUp within a broader physical and mental health package, but does not describe funded therapy sessions or an allowance, so enhanced mental-health support remains unresolved. No score input changed.

## Scheduled batch — 30 October 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 29 November 2026 unless new evidence arrives.

### BBHT Beratungsgesellschaft (Germany) — 15/100 provisional; unresolved

- https://www.bbht.de/karriere/bbht-als-arbeitgeber
- https://www.bbht.de/karriere/karriereweg-weiterbildung

Current employer pages reconfirm structured training, mentoring, coaching, fitness and pension benefits. They do not publish an annual individual learning allowance, comprehensive employer medical plan or employer-funded family-leave duration. No score input changed.

### Bikeleasing-Service (Germany) — 19/100 provisional; unresolved

- https://bikeleasing.de/karriere
- https://support.bikeleasing.de/hc/de/articles/36634089379474-Was-passiert-bei-Elternzeit-oder-Mutterschutz

The current careers page reconfirms subsidised fitness, flexible work and individually selected training, without a published annual learning budget. Separate parental-leave information covers the bicycle-leasing insurance product used by client employers and employees; it is not a Bikeleasing employee benefit and was not scored. No score input changed.

### Caspar Health (Germany) — 19/100 provisional; learning budget reconfirmed

- https://www.caspar-health.de/en/karriere
- https://goreha.jobs.personio.com/job/2566098

Current careers and permanent-employee role pages reconfirm a budget for learning, conferences and coaching. Free access to Caspar digital programmes covers movement, nutrition and mental strength but does not establish funded clinical therapy sessions. The existing learning input remains supported; no score input changed.

### CUJU / ROGON Technologies (Germany) — 15/100 provisional; no benefit schedule

- https://cuju.pro/
- https://cuju.pro/imprint

Current product and legal pages confirm the German operating company but provide no employee benefit schedule. Product services were not treated as employee benefits. No score input changed.

### DatAds (Germany) — 15/100 provisional; no benefit schedule

- https://www.datads.io/
- https://www.datads.io/datenschutz

Current product, help and legal pages do not publish an employer careers or benefit schedule. Product claims and generic professional-growth language were not scored. No score input changed.

### easybill (Germany) — 19/100 provisional; learning budget reconfirmed

- https://www.easybill.de/jobs/

The current careers page reconfirms a professional-development budget, remote-first work and 30 vacation days. It does not publish employer-funded family leave, comprehensive employer medical insurance or enhanced mental-health support. The existing learning input remains supported; no score input changed.

## Scheduled batch — 4 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 4 December 2026 unless new evidence arrives.

### ecophil GmbH (Germany) — 15/100 provisional; no benefit schedule

- https://join.com/companies/eco-philde

The current employer profile identifies the small German cleaning-products company and lists remote work only. There are no current openings or qualifying care disclosures. No score input changed.

### Ecoturn GmbH (Germany) — 15/100 provisional; unresolved

- https://join.com/companies/elektrovorteil/16711259-sales-manager-remote-m-w-d

A current full-time Germany role lists flexible hours, remote work, training and career-development opportunities. It does not specify an annual development budget, employer-funded family leave, health cover or other qualifying care terms. No score input changed.

### EffiNova GmbH (Germany) — 15/100 provisional; no benefit schedule

- https://effi-nova.de/

The current primary website confirms the energy-consulting entity but provides no careers or employee benefit schedule. No score input changed.

### FameGrowth (Germany) — 15/100 provisional; unresolved

- https://join.com/companies/famegrowth/16576102-ai-automation-und-content-operator-m-w-d

A current employer-supplied advert lists flexible hours, remote work and development opportunities. It publishes no annual learning allowance or qualifying family-health benefit. No score input changed.

### Genossenschaftsverband Bayern e.V. (Germany) — 19/100 provisional; learning support reconfirmed

- https://www.gv-bayern.de/karriere.html

The current employer page reconfirms financial support and paid release for auditor qualifications, supporting the existing learning input. It also lists supplementary health insurance, tutoring subsidies and family-care organising advice; these do not establish comprehensive medical insurance or subsidised childcare under the Care Score rules. No score input changed.

### HOPn UG (Germany) — 15/100 provisional; internship evidence excluded

- https://join.com/companies/hopneu/16021750-ai-and-machine-learning-internship

The reviewed advert is archived and covers an internship. Current linked openings are also internships, so they cannot establish a general employee benefit policy. No score input changed.

## Scheduled batch — 5 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 5 December 2026 unless new evidence arrives.

### hurra.com (Germany) — 15/100 provisional; unresolved learning terms

- https://www.hurra.com/de/karriere

The current employer page reconfirms supported events, workshops, webinars and learning platforms plus fitness and pension benefits. It does not publish an annual personal allowance, tuition reimbursement or qualifying family-health terms. No score input changed.

### ideenKiND GmbH (Germany) — 15/100 provisional; internship scope

- https://join.com/companies/ideenkind

The current employer profile lists career training, equipment, flexible hours and remote work. Its two current openings are internships, and no annual learning allowance or family-health terms are published. No score input changed.

### Interius Solutions GmbH (Germany) — 15/100 provisional; no benefit schedule

- https://www.interius.io/imprint
- https://join.com/companies/interius-solutions

Current sources confirm the German legal entity and remote-flexible work but publish no qualifying employee care benefit schedule. No score input changed.

### IT42morrow IFT GmbH (Germany) — 15/100 provisional; learning terms unresolved

- https://www.it42morrow.de/karriere/
- https://join.com/companies/it42morrow/16881892-devops-engineer-m-w-d

Current employer pages promise investment in certifications, training and conferences through an individual development plan. They do not state an annual allowance or tuition-reimbursement entitlement, so the learning-budget signal remains unresolved. No score input changed.

### ITconfig/all GmbH (Germany) — 15/100 provisional; source unavailable

- https://itconfigall.eu/karriere/

The employer careers page was unavailable during this review. Previously recorded qualification support does not specify an annual allowance or tuition reimbursement, and no new qualifying care evidence was found. No score input changed.

### Kiwimo-Product GmbH (Germany) — 15/100 provisional; internship scope

- https://www.kiwimo.com/karriere

The current Bonn careers page primarily advertises mandatory internships and provides no general employee benefit schedule. Kiwimo’s product features for measuring workforce mental health were not treated as benefits for its own employees. No score input changed.

## Scheduled batch — 11 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 11 December 2026 unless new evidence arrives.

### Lohnklar UG (Germany) — 15/100 provisional; development budget remains unresolved

- https://lohnklar.de/karriere

The current employer page lists 33 days' leave, a €50 monthly benefit card, flexible remote work and a personal budget for seminars, certificates and conferences. It does not define the budget amount or renewal period, and publishes no qualifying care-policy entitlement or numeric salary band. No score input changed.

### NaturGEG Vital GmbH (Germany) — 15/100 provisional; freelance evidence excluded

- https://join.com/companies/naturgegvitalde
- https://www.naturgegvital.de/pages/kontakt

The current company site confirms the German supplements business. The only located employer assignment remains freelance, so it cannot establish benefits for regular employees; no qualifying care policy was found. No score input changed.

### neoBIM GmbH (Germany) — 15/100 provisional; no scored benefit schedule

- https://join.com/companies/craft-aec-karriere
- https://join.com/companies/craft-aec-karriere/16896698-founder-associate-m-w-d-bauingenieurwesen-architektur-aec-flexibel-hybrid-naechste-generation-von-ai-tools

Current employee listings disclose flexible hours, remote work and equipment. They do not publish employer-funded family leave, health coverage, a defined annual learning allowance or another qualifying Care Score policy. No score input changed.

### Neurawork GmbH & Co. KG (Germany) — 15/100 provisional; entity resolved

- https://neurawork.ai/karriere
- https://neurawork.ai/unternehmen

The current company factsheet resolves the entity as Neurawork GmbH & Co. KG in Ampfing. Its careers page describes funded conference attendance and professional coaching, but not an employee-controlled annual allowance or tuition-reimbursement entitlement; no other qualifying care policy was found. No score input changed.

### OnlineVision (Germany) — 15/100 provisional; no benefit schedule

- https://join.com/companies/online-visioneu
- https://www.online-vision.eu/

Current sources confirm the Potsdam web and SEO agency. Generic training and mentoring do not establish a funded annual learning allowance, and no family-health benefit policy is published. No score input changed.

### Parto Group GmbH (Germany) — 21/100 provisional; pay transparency reconfirmed

- https://join.com/companies/gopartocom
- https://join.com/companies/gopartocom/16201009-senior-software-engineer-full-stack
- https://www.goparto.com/karriere

Current German employer listings continue to display role salary ranges, reconfirming the existing pay-transparency input. General workplace benefits and Parto's care-sector product do not establish additional employee care entitlements. No score input changed.

## Scheduled batch — 12 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 12 December 2026 unless new evidence arrives.

### Priesmeier & Bartsch GbR / SiPRi (Germany) — 15/100 provisional; freelance evidence excluded

- https://sipri-online.de/pages/impressum
- https://sipri-online.de/pages/wer-wir-sind
- https://join.com/companies/sipri-onlinede/16717008-performance-video-editor-cutter-m-w-d-direct-response-und-meta-ads-oder-freelance

Company-owned pages confirm Priesmeier & Bartsch GbR as the Braunschweig entity behind SiPRi. The located role remains freelance and therefore cannot establish benefits for regular employees. No score input changed.

### Simple First Consulting GmbH (Germany) — 21/100 provisional; corrected from 15

- https://www.simple-first.de/karriere
- https://www.simple-first.de/stellenangebote/ki-digitalisierungsberater-m-w-d
- https://www.simple-first.de/stellenangebote/steuerberater-m-w-d

Current company-owned employee job pages publish monthly salary ranges of €4,500–€6,000 and €5,500–€6,500, confirming pay transparency and adding 6 source-supported points. Regular coaching and external training opportunities do not define an annual learning allowance. Local provisional score changed from 15 to 21.

### syte GmbH (Germany) — 26/100 provisional; existing benefits reconfirmed

- https://www.syte.ms/karriere
- https://www.syte.ms/impressum

The current careers page reconfirms the shared €2,200 annual benefit budget usable for professional or private learning, wellbeing and Kita subsidy, plus access to coaching and mental-health offers. The existing childcare and learning inputs remain supported; coaching access still lacks enough coverage detail for a separate mental-health-budget point. No score input changed.

### TheFamilyGroup (Germany) — 15/100 provisional; no quantified care policy

- https://join.com/companies/thefamilygroup/16410345-founder-associate-chief-of-staff-m-f-d
- https://join.com/companies/thefamilygroup

A current German employee role offers competitive compensation and broad learning exposure but no numeric salary range, annual learning allowance or family-health entitlement. The company's family-product focus is not employee childcare support. No score input changed.

### vOffice Software (Germany) — 15/100 provisional; no benefit schedule

- https://intro.v-office.com/de/jobs

The current company-owned page confirms the German holiday-rental software business but does not expose employee benefit terms. No qualifying care policy was found, and unrelated virtual-office businesses were excluded. No score input changed.

### Wintama IT Solutions GmbH (Germany) — 19/100 provisional; corrected from 15

- https://www.wintama.de/ueber-uns/
- https://join.com/companies/wintamade
- https://join.com/companies/wintamade/16865066-senior-fullstack-developer-in-java-spring-boot-angular

The current company-owned benefits page explicitly offers employees online courses, conferences or an annual learning budget, confirming the learning signal and adding 4 source-supported points. Pension, flexible work and equipment do not establish additional family-health benefits. Local provisional score changed from 15 to 19.

## Evidence-first scoring correction — 12 November 2026

Applied the evidence-governance recommendation across all 131 reviewed companies. Statutory entitlements, legacy defaults and unresolved claims no longer earn employer points. Unknown remains distinct from explicit absence in the evidence ledger, while its numerical contribution is zero. Confirmed public-employer evidence and clearly labelled employee reports are the only inputs applied to the Care Score.

Publication now additionally requires every awarded point to have reviewed evidence. Each research record exposes employer-source points, employee-reported points, total evidence-backed points and employer-source coverage. Six previously published records with no evidence-backed awarded points moved back to the private research queue: Danone, IKEA, Lululemon, McKinsey & Company, Meta and Shopify. The public feed now contains 53 non-zero evidence-backed records.

This correction removes country-law baselines from provisional employer results. In particular:

- Simple First Consulting GmbH is 6/100, based solely on confirmed public salary ranges; the former 15-point German statutory baseline is excluded.
- Wintama IT Solutions GmbH is 4/100, based solely on its confirmed annual learning budget; the former statutory baseline is excluded.
- Applied Materials is 42/100 and Ensono is 26/100 after unresolved legacy inputs were removed; both remain unpublished pending verification.
- Allstate remains 36/100 with all awarded points supported by reviewed employer sources.
- Eurofins Ireland remains 23/100, with 2 public-source points and 21 clearly labelled employee-reported points pending policy verification; no statutory baseline is included.

The 16-signal weights and Care Score v1.1.0 formula are unchanged. The correction changes which researched inputs are eligible to enter the formula, not the arithmetic itself.

## Scheduled batch — 17 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged, and unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 17 December 2026 unless new evidence arrives.

### XAAS GmbH & Co. KG (Germany) — 6/100 provisional; childcare subsidy reconfirmed

- https://xaas-it.com/karriere/
- https://xaas-it.com/

The current Hamburg employer page reconfirms a childcare subsidy for young children, supporting the existing childcare input. Workshops, seminars, certifications and individual development roadmaps do not define an annual employee-controlled learning allowance or tuition-reimbursement entitlement. No score input changed.

### yfood Labs GmbH (Germany) — 0/100; personal budget remains unresolved under the strict formula

- https://yfood.com/en-eu/pages/career

The current Munich careers page reconfirms a personal development budget usable for external training, workshops and courses. It still does not state an amount, annual renewal or tuition-reimbursement entitlement, so the strict learning-budget signal remains unresolved. Fitness membership support, health initiatives and HR check-ins do not establish therapy coverage or a mental-health allowance. No score input changed.

### HybridOffice21 GmbH / Yoffix (Germany) — 0/100; entity confirmed, no benefit schedule

- https://yoffix.com/impressum
- https://join.com/companies/yoffix

The current company imprint confirms HybridOffice21 GmbH as the Berlin entity operating Yoffix. No country- and entity-scoped employee care benefit schedule was found, and the employer profile does not establish qualifying entitlements. No score input changed.

### A.Team — 0/100; contractors kept separate from direct employees

- https://www.a.team/
- https://www.a.team/join
- https://www.a.team/legal/terms-of-service

Current company pages focus on the independent builder network, and the platform terms explicitly state that the relationship is not employment. Sponsored credentials for network builders cannot establish a benefit for A.Team's direct employees. No current direct-employee policy with qualifying care benefits was found. No score input changed.

### AutoHDR — 0/100; no employee benefit policy

- https://www.autohdr.com/
- https://knowledge.autohdr.com/faqs

Current official pages confirm the product and invite prospective applicants to contact the company, but publish no employee benefit terms. Affiliate discounts, creator bounties and customer team-account features are not employee benefits. No score input changed.

### Bulldog Digital Media (United Kingdom) — 0/100; no qualifying care policy

- https://bulldogdigitalmedia.com/about/

The current UK employer site continues to identify the agency but does not publish employer-funded family leave, health coverage, an annual learning allowance or another qualifying Care Score policy. Generic work-life balance and educational content are not scored benefits. No score input changed.

## Scheduled batch — 18 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The Care Score v1.1.0 formula is unchanged. Three companies now have source-supported non-zero scores; unknown benefits remain unresolved rather than being treated as absence. Revisit unresolved claims on or after 18 December 2026 unless new evidence arrives.

### Meta (United States) — 0/100; US terms still unresolved

- https://www.metacareers.com/benefits/
- https://about.fb.com/wp-content/uploads/2021/11/Metas-Progress-on-Civil-Rights-Audit-Commitments.pdf

The employer benefits page continues to describe medical, mental-health and wellbeing benefits that vary by location, without exposing a sufficiently scoped current US benefit schedule in the reviewed material. The historical leadership disclosure uses director-and-above rather than the formula's VP-and-above definition. No score input changed.

### Shopify (Canada) — 11/100, newly publishable locally

- https://www.shopify.com/careers/_6f89cfb5-aa5c-4fb6-8231-5dcaa2309e16

A current Canada employee role explicitly confirms globally available fertility benefits and mental-health support for employees and dependants, including confidential counselling and coaching sessions. These support broader fertility support (6 points) and the mental-health signal (5 points). Paid parental leave is offered but its Canadian paid duration is not stated. Health and welfare coverage remains conditional by country in the published wording, so no health-insurance point is inferred.

### McKinsey & Company (United States) — 0/100; regional eligibility unresolved

- https://www.mckinsey.com/us/careers/careers-in-the-united-states
- https://www.mckinsey.com/careers/life-at-mckinsey/benefits
- https://www.mckinsey.com/~/media/mckinsey/about%20us/social%20responsibility/sustainable%20inclusive%20growth%20report/sustainable-and-inclusive-growth-report-2024.pdf

Current employer material lists healthcare, parental leave, fertility and adoption assistance, backup care and tuition reimbursement, but explicitly says programs vary by role, region and office. The US page links to the global schedule without resolving which terms apply to US colleagues. The global pay-equity analysis is not a published audited gender-pay-gap report under the formula. No score input changed.

### Danone (France) — 10/100, newly publishable locally

- https://careers.danone.com/fr/en/about-us/life-at-danone.html
- https://careers.danone.com/en-global/jobs/cdi-global-rgm-transformation-capability-lead-m-f-28358-en-us.html

Current France employer pages and a current Paris employee role confirm 14 additional covered maternity days, 14 additional covered paternity days and a France health-care plan. Only the two employer-funded weeks above the legal baseline are stored; statutory leave is not added. The result is maternity 3 points, paternity 2 points and health insurance 5 points.

### IKEA / Ingka (Sweden) — 0/100; entity and country terms unresolved

- https://www.ikea.com/se/sv/this-is-ikea/work-with-us/
- https://www.ikea.com/dk/da/files/pdf/c7/70/c7703fa5/ingkagroup_annualsummaryandsustainabilityreport_fy25.pdf

The current Ingka report describes core parental-leave and insurance benefits across countries but does not publish Sweden-specific durations or coverage terms. The record still needs a stable Swedish employer-entity scope because IKEA-branded employment spans Ingka and Inter IKEA entities. Country-specific benefits from Poland, Australia and other markets were excluded. No score input changed.

### lululemon (Canada) — 5/100, newly publishable locally

- https://corporate.lululemon.com/careers
- https://corporate.lululemon.com/~/media/Files/L/Lululemon/investors/annual-reports/lululemon-2025-annual-report.pdf

Current careers and annual reporting confirm a global Parenthood program providing paid maternity, paternity and adoption leave of up to six months to eligible employees. Paid adoption leave supports the adoption signal (5 points). Because the maximum varies with eligibility and tenure, no exact Canadian maternity or paternity duration is entered. Extended health-plan and EAP wording remains insufficiently specific for additional signals.

## Scheduled batch — 19 November 2026

Repeated research for six unpublished companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The formula is unchanged. One company now meets the evidence and identity review gate for publication; unknown benefits remain unresolved rather than being presented as absent. Revisit unresolved claims on or after 19 December 2026 unless new evidence arrives.

### Caul Group Residential (United States) — 0/100; agent partnership terms excluded

- https://caulgroup.com/careers/
- https://caulgroup.com/about-us/

Current company-owned pages reconfirm a North Carolina residential real-estate team brokered by eXp Realty. Training, workshops, technology and business support are offered to affiliated agents, but the pages do not establish employee status or a qualifying employee care benefit. No score input changed.

### Credit Wellness, LLC (United States) — 0/100; identity and policy unresolved

- https://creditwellness.com

The imported company site remained unavailable and no current primary employer benefit policy could be retrieved. Similarly named businesses and third-party contractor advertisements were excluded. No score input changed.

### Dry Ground AI (United States) — 0/100; no employee benefit schedule

- https://dryground.ai/

The company-owned AI consulting site does not publish an employee benefit policy or current role with qualifying care terms. No score input changed.

### EverAI (France roles; EverAI Limited, Malta) — 5/100, newly publishable locally

- https://www.everai.ai/
- https://jobs.ashbyhq.com/everai/c4286e43-13f4-49f2-a413-d341ec01815d/

The company-owned site identifies EverAI Limited, registration C107181 in Malta, and links to the same Ashby employer board. A current full-time France role reconfirms unlimited one-to-one sessions with psychologists and lifestyle experts through OpenUp for the worker and up to three family members. This supports the mental-health signal (5 points). The role prefers B2B engagement, which is retained in the provenance. Dedicated learning funds lack an annual renewal term, and the $100 monthly insurance allowance does not establish comprehensive medical coverage.

### IAPWE (United States) — 0/100; freelance work and membership resources excluded

- https://iapwe.org/about
- https://iapwe.org/gspwa-apply/
- https://iapwe.org/freelancers/

Current organization pages describe per-article writing and editing work, member resources and a freelance job board. They do not establish regular employee status or a company-funded care benefit policy. Membership tools and third-party job listings were excluded. No score input changed.

### Mitre Media (United States/Canada scope unresolved) — 0/100

- https://mitremedia.com/
- https://mitremedia.com/pdfs/media-kit.pdf

Current company-owned material confirms the financial-media business but does not publish employee care benefits. The official contact footprint remains Dallas-based while the imported record is Canadian, so country scope is unresolved. The unrelated MITRE research organization was excluded. No score input changed.

## Scheduled batch — 21 November 2026

Repeated research for one unpublished company and five published companies after the 30-day wait. Changes are LOCAL ONLY, pending publication. No commit, push, deployment or RemoteShe changes performed. The Care Score v1.1.0 formula is unchanged. Two published scores changed on new employer evidence; unknown benefits remain unresolved rather than being presented as absent. Revisit unresolved claims on or after 21 December 2026 unless new evidence arrives.

### Parkosecure GmbH (imported Germany record; employer is Swiss) — 0/100 and unpublished

- https://join.com/companies/parkosecurech
- https://join.com/companies/parkosecurech/16831030-finanzen-und-hr-60-80

Current employer material identifies Parkosecure GmbH as a Regensdorf, Switzerland business and advertises Swiss roles. It lists flexible working, home office, five weeks of holiday and one workation week, but no qualifying Care Score policy. The imported German identity and its old 14/4-week leave and medical-plan values remain unsupported, so the company stays research-pending and unpublished.

### Elastic (Netherlands) — 23/100, increased from 17

- https://jobs.elastic.co/jobs/sales/the-netherlands/sales-specialist-security/8303381
- https://www.elastic.co/jp/pdf/elastic-sustainability-report-2023.pdf

A current Netherlands vacancy reconfirms a minimum of 16 weeks of parental leave and publishes a euro-denominated on-target earnings range for the role. The historical employer report establishes that the gender-neutral global minimum is paid. The existing leave points remain valid and the public Netherlands salary band adds six pay-transparency points. Other benefits described as available only in many locations remain unresolved for the Netherlands.

### L'Oréal (France) — 22/100, increased from 15

- https://careers.loreal.com/en/benefits-wellbeing
- https://www.loreal.com/-/media/project/loreal/brand-sites/corp/master/lcorp/3-commitments/2026/for-the-people/promoting-diversity-and-inclusion/lorealdiversityequityinclusionreport2025accessible.pdf

Current employer reporting reconfirms at least 14 fully paid primary-parent weeks and states that France extends fully paid secondary-parent leave to eight weeks. It also confirms at least three paid caregiver days per year for eligible employees. This adds two secondary-parent-leave points and five caregiver-leave points. The welcome-back interview following parental leave is not treated as a professional returnship, and country-variable childcare is not inferred for France.

### Medtronic (Galway, Ireland) — 12/100; current policy reconfirmed

- https://www.medtronic.com/en-ie/our-company/careers/culture.html
- https://www.medtronic.com/en-ie/contact-us.html
- https://news.medtronic.com/benefits-are-built-for-every-chapter-newsroom

The current Ireland-localised Europe careers page reconfirms up to six weeks of Family Care Leave at 100% base pay, while the employer location page identifies the Galway office. It does not publish a separate Ireland parental duration, health-insurance schedule or funded mental-health treatment. The existing global family-care component and caregiver points remain unchanged.

### Roche (Switzerland) — 7/100; childcare reconfirmed

- https://careers.roche.com/global/en/rotkreuz
- https://careers.roche.com/global/en/switzerland

Current Swiss and Rotkreuz careers pages reconfirm onsite childcare, maternity and partnership leave, and support when caring for close relatives. Only childcare remains scored: current paid leave durations and paid caregiver-leave terms are not published. A 2022 vacancy stated 18 and 10 weeks, but it is not used to certify the current policy without newer duration evidence.

### Google (United States) — 5/100; no additional scoped policy found

- https://www.google.com/about/careers/applications/benefits/
- https://www.sec.gov/Archives/edgar/data/1652044/000130817926000342/goog-20260424.htm

The current public benefits route still did not expose a country-scoped schedule with paid leave, fertility, childcare, caregiver or mental-health treatment terms. Search results for current jobs linked back to the same generic benefits route. The 2026 issuer proxy remains sufficient only for employee medical, dental and vision plans, so the score stays unchanged.

## Scheduled batch — 26 November 2026

Reviewed six unpublished employers. Results are local and pending publication. Revisit unresolved claims on or after 26 December 2026 unless new evidence arrives.

- **Autodesk (USA).** The current US policy pays the first two weeks of family caregiver leave at 100% for eligible US employees and interns scheduled at least 20 hours per week, with documentation of a qualifying family member's serious condition. The six paid bonding weeks and typical six paid birth-recovery weeks are supported separately. The employer also documents eligible adoption reimbursement, fertility support, menopause support and comprehensive US health insurance. Confirmed these inputs for the index. Recheck the announced 2027 increase to 12 weeks of paid parental leave and six weeks of paid family leave after it takes effect. IVF under a health plan and eligibility for a formal professional returnship remain unresolved. [US leave policy](https://benefits.autodesk.com/time-away/leaves-of-absence-other-time-off) · [Family support](https://benefits.autodesk.com/everyday-living/family-support) · [Enrollment eligibility](https://benefits.autodesk.com/enrolling/eligibility) · [2027 changes](https://benefits.autodesk.com/enrolling/whats-new-for-2027)
- **Squarespace (USA).** Verified comprehensive medical, dental and vision coverage with links to mainland and Hawaii plans. The company lists a family-leave maximum of 20 weeks or local equivalent. Parent-specific durations, financial adoption terms and funded mental-health treatment remain unresolved. [Employer careers](https://www.squarespace.com/about/careers) · [Employer benefits overview](https://www.squarespace.com/careers/marketing)
- **Webflow (USA).** Reconfirmed the employer's parental leave schedule, health coverage, menopause care and mental-health sessions. The FAQ describes learning stipends and family planning. Annual stipend terms and financial adoption and fertility eligibility still need confirmation. [Employer FAQ](https://webflow.com/company/careers/faq)
- **Intercom / Fin (Ireland).** Employer recruiting material identifies Dublin and describes health and family benefits. Ireland-specific employer-paid leave durations, childcare support and learning budget remain unresolved. [Fin careers](https://fin.ai/careers)
- **Zoom (USA).** The US salaried schedule reconfirms medical plans, professional development book reimbursement and eligibility for paid parental leave after six months. The employer family benefits page describes financial support for fertility and adoption. US paid leave durations and funded therapy terms remain unresolved. [US salaried benefits](https://www.careers.zoom.us/united-states-salary) · [Family benefits](https://www.careers.zoom.us/benefits)
- **Typeform (Spain).** Current careers material provides general benefits information, and the 2022 report is historical. Current employer-funded paid leave, health insurance and learning budget terms for Spain remain unresolved. [Employer careers](https://www.typeform.com/careers) · [Historical report](https://public-assets.typeform.com/public/terms-and-conditions/2022-einf-en.pdf)

## Low-score spot check — 26 November 2026

- **Datadog (USA), 10 to 16/100 locally.** A current US job posting gives a salary band across three city offices, adding six pay-transparency points. The benefits page describes fully paid parental leave after three months of service. The number of paid weeks and which US offices qualify for specific family-forming services remain unresolved. [US job posting](https://careers.datadoghq.com/detail/8238495/) · [Benefits](https://careers.datadoghq.com/benefits/)
- **Google (USA), 5/100.** An employer announcement from 2022 gives minimum durations for parental and caregiver leave. Current US paid terms and eligibility still need confirmation. [2022 announcement](https://blog.google/company-news/outreach-and-initiatives/diversity/international-womens-day-2022/)
- **Stripe (USA), 11/100.** Current US recruiting material supports the existing public pay-band and health coverage signals. The reviewed posting provides no paid parental duration or qualifying fertility, adoption or mental-health policy details. [US job posting](https://stripe.com/careers/listing/people-partner-technology/7466921)

## Follow-up on low scores — 26 November 2026

- **Google (USA), 5 to 33/100 locally.** A current vacancy publishes US pay and describes 18 weeks of baby bonding and 28–30 weeks of combined disability and bonding leave for eligible US employees. The lower, corroborated paid figures of 24 weeks for birth parents and 18 weeks for non-birth parents are used. Google also describes US access to licensed counselors and clinical psychologists. Current US caregiver leave, childcare and fertility terms remain unresolved. [US vacancy](https://www.google.com/about/careers/applications/jobs/results/95814173018989254-engineering-analyst-trust-and-safety-payments) · [Leave announcement](https://blog.google/company-news/outreach-and-initiatives/diversity/international-womens-day-2022/) · [Employer-supplied paid leave details](https://www.hrdive.com/news/google-expands-pto-sets-minimum-20-days-vacation/618108/) · [Mental-health benefits](https://blog.google/innovation-and-ai/technology/health/google-mental-health-awareness-month-2024/)
- **P&G (USA), 10 to 31/100 locally.** The US employee policy supports 16 weeks for birth mothers and eight weeks for other eligible parents. Current US vacancies publish pay bands. Specific US childcare subsidy and paid caregiver eligibility remain unresolved. [US employee policy](https://us.pg.com/policies-and-practices/employee-policies/) · [US vacancy](https://www.pgcareers.com/us/en/job/R000160395/Associate-Researcher-Surface-Care)
- **Figma (USA), 9 to 15/100 locally.** A current US role publishes its annual base salary range. The employer page describes parental leave and fertility and mental-health support. Specific paid leave weeks, covered treatments and eligibility remain unresolved. [US vacancy](https://job-boards.greenhouse.io/figma/jobs/6224661004) · [Employer benefits](https://www.figma.com/careers/)

## GitLab by employing entity · 29 November 2026

- **United States** gained seven points for documented backup childcare, moving from 27 to 34. This records newly verified evidence. The public parental-leave guide clarifies eligibility and adds zero points. [Vivvi benefit](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/#vivvi-caregiving-benefits) · [US leave policy](https://handbook.gitlab.com/handbook/people-policies/leave-of-absence/us/)
- **GitLab France S.A.S.** has five documented health-insurance points and 15 unresolved signals. The employer pays the full employee premium. French leave supplements need a separate assessment of applicable entitlements. [French entity handbook](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/france-sas/) · [French statutory baseline](https://entreprendre.service-public.gouv.fr/vosdroits/F33754)

- **GitLab Ireland Ltd** has four documented signals and 12 unresolved. The Irish handbook describes up to 16 weeks at full salary for maternity and adoptive leave, including applicable state payments. Its link to GitLab’s company-wide paid parental policy and its explicit reference to the 16-week period support the non-birth-parent component. The local two-week paternity top-up earns no additional weeks. VHI premiums cover full-time employees and eligible dependants. Caregiver pay for the first 25 working days depends on receiving the state benefit. The formula yields 27 points. The leave guide earns zero additional points. The Irish handbook lists an older public payment amount, so use the Department’s current rate and qualifying conditions. [Irish entity handbook](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/gitlab-ireland-ltd/) · [Company parental leave](https://handbook.gitlab.com/handbook/people-group/time-off-and-absence/leave-types/#gitlab-parental-leave) · [Department of Social Protection](https://www.gov.ie/en/department-of-social-protection/services/maternity-benefit/)

## Maternity pay phases · 29 November 2026

Added local employer policy details for 19 published records after the maternity pay-rate pilot. The published phases carry their own source, eligibility and review date. Where the employer documents only part of a schedule, the detail identifies that component and the unresolved terms. Statutory-only continuation is labelled separately. The numeric inputs and Care Score v1.1.0 totals remain as previously reviewed.

- **United States:** Adobe, Autodesk, Automattic, Bank of America, Citigroup, Duolingo, Etsy, GitLab, Microsoft, Procter & Gamble and Salesforce. Adobe lists separate eligibility paths. Microsoft and Procter & Gamble have only one phase with a current verified rate. [Adobe leave plans](https://benefits.adobe.com/us/time-off/leaves-of-absence) · [Microsoft US leave](https://usbenefits.microsoft.com/us/en/leave-of-absence.html) · [P&G US employee policies](https://us.pg.com/policies-and-practices/employee-policies/)
- **United Kingdom:** Deloitte, EY and PwC. EY separates weeks 1–6 at full pay, weeks 7–31 at 80% and weeks 32–39 at statutory pay. [EY UK employer policy](https://www.ey.com/en_uk/careers/what-its-like-to-work-here/belong) · [PwC UK employer policy](https://www.pwc.co.uk/careers/working-at-pwc/reward-benefits.html)
- **Ireland:** GitLab Ireland Ltd and the Medtronic Galway bonding component. The Irish GitLab policy includes the applicable state benefit in its full-salary promise. Eurofins remains employee-reported. [GitLab Ireland handbook](https://handbook.gitlab.com/handbook/total-rewards/benefits/general-and-entity-benefits/gitlab-ireland-ltd/) · [Medtronic Ireland careers](https://www.medtronic.com/en-ie/our-company/careers/culture.html)
- **France and Switzerland:** L’Oréal, Schneider Electric and Nestlé. The L’Oréal minimum and the French provision overlap. [L’Oréal France employer reporting](https://www.loreal-finance.com/eng/2024-universal-registration-document/en/article/235/) · [Schneider Electric France](https://www.se.com/ww/fr/about-us/newsroom/news/press-releases/schneider-electric-distingu%C3%A9-au-classement-linkedin-top-companies-france-2023-6440f2fa54636f68c9066ef8/) · [Nestlé Switzerland](https://www.nestle.ch/de/media/pressreleases/mehr_zeit_fur_familie)
