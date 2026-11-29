import { breakdown, tierFor, SIGNALS, type CareScoreInput } from '../lib/careScore';
import research from './company-research.json';
import { COMPANIES, type Company } from './carefolio-companies';
import { publicationStatus } from '../lib/company-publication';

export type EvidenceStatus = 'Indexed' | 'Employer confirmed' | 'Evidence reviewed' | 'Employee reported · pending review' | 'Research reviewed · provisional';

export type EvidenceSource = {
  label: string;
  url: string;
  note: string;
};

export type IndexRecord = {
  id: string;
  name: string;
  country: string;
  industry: string;
  remotePolicy: string;
  scope: string;
  status: EvidenceStatus;
  lastReviewed: string;
  inputs: CareScoreInput;
  sources: EvidenceSource[];
  findings: PolicyFinding[];
  documentedLocalSignals: string[];
  employeeReport?: (typeof COMPANIES)[number]['employee_report'];
  researchReview?: (typeof COMPANIES)[number]['research_review'];
  publicGuide?: (typeof COMPANIES)[number]['public_benefits_guide'];
  maternityPayPolicy?: Company['maternity_pay_policy'];
};

const signalFields: Record<string, keyof CareScoreInput> = {
  ivf: 'ivf_coverage', fertility: 'fertility_support', menopause: 'menopause_support', period: 'period_leave',
  maternity: 'maternity_leave_weeks', paternity: 'paternity_leave_weeks', childcare: 'childcare_support',
  caregiver: 'caregiver_leave', adoption: 'adoption_support', rtw: 'return_to_work_program',
  women_leaders: 'women_leadership_percent', equal_pay: 'equal_pay_audited', pay_transparency: 'pay_transparency',
  health: 'health_insurance', mental_health: 'mental_health_budget', learning: 'learning_budget',
};

type FindingState = 'local' | 'minimum' | 'otherScope' | 'reported' | 'unavailable' | 'unresolved';
type ResearchSignal = { status: string; value_basis?: string };
const reviews = new Map<string, Record<string, ResearchSignal>>(research.map(review => [review.id, review.signals]));
export type PolicyFinding = {
  key: string; label: string; state: FindingState; note?: string; url?: string;
  eligible?: string; locations: string[]; reviewed?: string; value?: number | boolean | null;
};

const signalLabels = new Map(SIGNALS.map(signal => [signalFields[signal.key], signal.label]));

function findingsFor(company: Company): PolicyFinding[] {
  return SIGNALS.map(signal => {
    const field = signalFields[signal.key];
    const evidence = company.benefit_evidence?.[field];
    const finding = reviews.get(company.id)?.[field];
    const locations = evidence?.locations ?? [];
    const minimum = finding?.value_basis === 'minimum' && ['confirmed', 'contradicted'].includes(finding.status);
    let state: FindingState = 'unresolved';
    if (finding?.status === 'employee_report') {
      state = 'reported';
    } else if (evidence?.source_url) {
      if (evidence.status === 'unavailable') state = locations.includes(company.country) ? 'unavailable' : 'otherScope';
      else if (evidence.status === 'confirmed' || minimum) {
        if (!locations.includes(company.country)) state = 'otherScope';
        else if (minimum) state = 'minimum';
        else state = 'local';
      }
    }
    const groups = evidence?.employment_types?.filter(group => group !== 'See source and eligibility note');
    return {
      key: signal.key, label: signal.label, state, locations, value: company[field],
      url: evidence?.source_url, note: evidence?.note, reviewed: evidence?.verified_at, eligible: groups?.join(', '),
    };
  });
}

function sourcesFor(company: (typeof COMPANIES)[number]): EvidenceSource[] {
  const entries = Object.entries(company.evidence ?? {});

  if (!entries.length) {
    return [{
      label: 'Employer public profile',
      url: company.website,
      note: 'This indexed record is part of the RemoteShe research snapshot. Signal-level public links are still being reconciled in Carefolio.',
    }];
  }

  return entries.map(([key, url]) => ({
    label: signalLabels.get(key as keyof CareScoreInput) ?? key.replaceAll('_', ' '),
    url,
    note: company.evidence_notes?.[key] ?? `Public source linked to the ${signalLabels.get(key as keyof CareScoreInput) ?? key} signal.`,
  }));
}

// Carefolio owns this public research dataset. RemoteShe consumes the
// generated Carefolio feed rather than acting as a second score authority.
// Every displayed score is recomputed below from the versioned formula.
export const indexRecords: IndexRecord[] = COMPANIES
  .filter((company) => publicationStatus(company) === 'published')
  .map((company) => {
    const findings = findingsFor(company);
    return {
      id: company.id,
      name: company.name,
      country: company.country,
      industry: company.industry,
      remotePolicy: company.remote_policy,
      employeeReport: company.employee_report,
      researchReview: company.research_review,
      publicGuide: company.public_benefits_guide,
      maternityPayPolicy: company.maternity_pay_policy,
      scope: `${company.employee_report ? `${company.employee_report.scope} · ` : ''}${company.remote_policy} · ${company.evidence ? `${Object.keys(company.evidence).length} signal sources linked` : 'signal sources being reconciled'}`,
      status: company.employee_report && (company.research_review?.employee_reported_points ?? 0) > 0
        ? 'Employee reported · pending review'
        : company.research_review?.unresolved_signals
          ? 'Research reviewed · provisional'
          : company.research_review?.evidence_coverage_percent === 100
            ? 'Employer confirmed'
            : company.evidence ? 'Evidence reviewed' : 'Indexed',
      lastReviewed: company.last_reviewed ?? '24 August 2026',
      inputs: company,
      sources: sourcesFor(company),
      findings,
      documentedLocalSignals: findings.filter(f => f.state === 'local' && !!f.value).map(f => f.key),
    };
  });

export type ScoredIndexRecord = IndexRecord & {
  score: number;
  tier: ReturnType<typeof tierFor>;
  signals: ReturnType<typeof breakdown>['signals'];
};

export const scoredIndexRecords: ScoredIndexRecord[] = indexRecords
  .map((record) => {
    const result = breakdown(record.inputs);
    return { ...record, score: result.computed, tier: tierFor(result.computed), signals: result.signals };
  })
  .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

// Retain every unpublished company for research; never invent a minimum score.
export const pendingResearchCompanies = COMPANIES
  .filter((company) => publicationStatus(company) === 'research_pending')
  .map((company) => ({
    id: company.id,
    name: company.name,
    country: company.country,
    website: company.website,
    status: 'research_pending' as const,
    reason: breakdown(company).computed === 0 ? 'No scored benefit evidence yet' : 'Research review pending',
  }));

export const evidenceDisclaimer =
  'Care Scores are based on publicly available employer information and evidence submitted by companies or employees. Employee reports are labelled separately and may be awaiting policy verification. Each record carries a review date. New evidence can change the calculation even if the policy stays the same. Check your employing entity and eligibility in the linked terms.';
