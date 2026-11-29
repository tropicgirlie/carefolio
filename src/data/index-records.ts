import { breakdown, tierFor, SIGNALS, type CareScoreInput } from '../lib/careScore';
import { COMPANIES } from './carefolio-companies';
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
  documentedLocalSignals: string[];
  employeeReport?: (typeof COMPANIES)[number]['employee_report'];
  researchReview?: (typeof COMPANIES)[number]['research_review'];
  publicGuide?: (typeof COMPANIES)[number]['public_benefits_guide'];
};

const signalLabels = new Map(SIGNALS.map((signal) => [signal.key, signal.label]));

// A directory filter asks for published evidence in the reviewed market. The
// research score may additionally include group statistics or employee reports.
function documentedLocalSignals(company: (typeof COMPANIES)[number]): string[] {
  const localInputs: Record<string, number | boolean> = {};
  for (const [key, evidence] of Object.entries(company.benefit_evidence ?? {})) {
    if (evidence.status !== 'confirmed' || !evidence.source_url || !evidence.locations?.includes(company.country)) continue;
    const value = company[key as keyof typeof company];
    if (typeof value === 'number' || typeof value === 'boolean') localInputs[key] = value;
  }
  return breakdown(localInputs).signals.filter(signal => signal.earned > 0).map(signal => signal.key);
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
    label: signalLabels.get(key) ?? key.replaceAll('_', ' '),
    url,
    note: company.evidence_notes?.[key] ?? `Public source linked to the ${signalLabels.get(key) ?? key} signal.`,
  }));
}

// Carefolio owns this public research dataset. RemoteShe consumes the
// generated Carefolio feed rather than acting as a second score authority.
// Every displayed score is recomputed below from the versioned formula.
export const indexRecords: IndexRecord[] = COMPANIES
  .filter((company) => publicationStatus(company) === 'published')
  .map((company) => ({
    id: company.id,
    name: company.name,
    country: company.country,
    industry: company.industry,
    remotePolicy: company.remote_policy,
    employeeReport: company.employee_report,
    researchReview: company.research_review,
    publicGuide: company.public_benefits_guide,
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
    documentedLocalSignals: documentedLocalSignals(company),
  }));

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
  'Care Scores are based on publicly available employer information and evidence submitted by companies or employees. Employee reports are labelled separately and may be awaiting policy verification. Scores are reviewed monthly and may change when benefits or policies change. A score is a research aid, not an endorsement or a guarantee of an individual employee’s experience.';
