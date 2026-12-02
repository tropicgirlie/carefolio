import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import { CARE_SCORE_VERSION, MAX_RAW_TOTAL, GROUPS, SIGNALS } from '../lib/careScore';
import { evidenceDisclaimer, scoredIndexRecords, type PolicyFinding, type ScoredIndexRecord } from '../data/index-records';

import { publicPageMeta } from '../lib/public-page-meta';

const signalColors = ['#5635BD', '#E4A522', '#B94F73', '#4C8A67', '#D8CDF5'];

const tierClass = (score: number) => {
  if (score >= 90) return 'gold';
  if (score >= 75) return 'rising';
  if (score >= 60) return 'listed';
  return 'threshold';
};

function Logo() {
  return <Link className="cf-logo" to="/" aria-label="Carefolio Index home"><img src="/brand/carefolio-human-index-wordmark.svg" alt="Carefolio" /><i>Index</i></Link>;
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="cf-header">
    <div className="cf-frame cf-header-inner">
      <Logo />
      <nav className={open ? 'cf-nav is-open' : 'cf-nav'} aria-label="Main navigation">
        <Link to="/directory" onClick={() => setOpen(false)}>Directory</Link>
        <Link to="/methodology" onClick={() => setOpen(false)}>Methodology</Link>
        <Link to="/corrections" onClick={() => setOpen(false)}>Corrections</Link>
        <a href="https://www.remoteshe.co" onClick={() => setOpen(false)}>RemoteShe <span aria-hidden="true">↗</span></a>
      </nav>
      <Link className="cf-admin-link" to="/admin/evidence">Evidence admin</Link>
      <button className="cf-menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X size={19} /> : <span>Menu</span>}</button>
    </div>
  </header>;
}

function Footer() {
  return <footer className="cf-footer">
    <div className="cf-frame">
      <Logo />
      <p>Carefolio Index is an independent research framework for understanding the conditions around work. It’s free to use. If you find it useful, you can support the research.</p>
      <div>
        <Link to="/methodology">Care Score v{CARE_SCORE_VERSION}</Link>
        <Link to="/corrections">Corrections process</Link>
        <Link to="/privacy">Privacy</Link>
        <a href="https://buymeacoffee.com/luana.designs" target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
      </div>
    </div>
  </footer>;
}

function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/';
    const record = scoredIndexRecords.find(item => path === `/companies/${item.id}`);
    const meta = publicPageMeta(path, record);
    document.title = meta.title;
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute('content', meta.title);
    }
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute('content', meta.description);
    }
    const url = `https://www.carefolio.io${path}`;
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [pathname]);
  return <div className="cf-site"><SiteHeader /><main>{children}</main><Footer /></div>;
}

function EvidenceMap() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [orbitTurn, setOrbitTurn] = useState(0);
  const active = SIGNALS[activeIndex]!;

  return <div className="cf-evidence-map" aria-label="Explore the 16 research topics" onPointerMove={(event) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const degrees = Math.atan2(event.clientY - bounds.top - bounds.height / 2, event.clientX - bounds.left - bounds.width / 2) * 180 / Math.PI;
    setOrbitTurn(Math.round(degrees * 0.12));
  }} onPointerLeave={() => setOrbitTurn(0)}>
    <p className="cf-bloom-instruction">Select a topic</p>
    <div className="cf-bloom-orbit" style={{ '--bloom-turn': `${orbitTurn}deg` } as React.CSSProperties}>
      {SIGNALS.map((signal, index) => <button key={signal.key} type="button" className={activeIndex === index ? 'cf-signal-dot is-active' : 'cf-signal-dot'} onClick={() => setActiveIndex(index)} onFocus={() => setActiveIndex(index)} aria-pressed={activeIndex === index} aria-label={signal.label} style={{ '--angle': `${(360 / SIGNALS.length) * index}deg`, '--dot-color': signalColors[GROUPS.indexOf(signal.group)] } as React.CSSProperties}><b aria-hidden="true">•</b><em>{signal.label}</em></button>)}
    </div>
    <div className="cf-map-center"><img src="/brand/carefolio-human-index-mark.svg" alt="" /><span>16 topics</span></div>
    <div className="cf-map-inspector"><span>{active.group}</span><b>{active.label}</b></div>
  </div>;
}

function ScoreMark({ score, compact = false }: { score: number; compact?: boolean }) {
  return <div className={`cf-score-mark ${tierClass(score)}${compact ? ' compact' : ''}`}><strong>{score}</strong><span>/ 100</span></div>;
}

const alphabeticRecords = [...scoredIndexRecords].sort((a, b) => a.name.localeCompare(b.name) || a.country.localeCompare(b.country));
const countries = [...new Set(alphabeticRecords.map(record => record.country))].sort();

function ReviewTag({ label }: { label: 'Reviewed' | 'Awaiting review' | 'Self-reported' }) {
  return <span className="cf-review-tag" data-reviewed={label === 'Reviewed'}>{label}</span>;
}

function profileReviewLabel(record: ScoredIndexRecord) {
  if (record.findings.some(f => ['local', 'minimum', 'unavailable'].includes(f.state))) return 'Reviewed';
  if (record.findings.some(f => f.state === 'reported')) return 'Self-reported';
  return 'Awaiting review';
}

function reportLink(record: ScoredIndexRecord) {
  return '/corrections?' + new URLSearchParams({ company: record.name, country: record.country });
}

function DirectoryBlock() {
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');
  const [benefit, setBenefit] = useState('');
  const records = useMemo(() => alphabeticRecords.filter(record =>
    (!country || record.country === country) &&
    (!benefit || record.documentedLocalSignals.includes(benefit)) &&
    `${record.name} ${record.industry}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [query, country, benefit]);

  return <section className="cf-directory-section" id="directory"><div className="cf-frame">
    <h2>Find an employer policy</h2>
    <div className="cf-filters cf-policy-filters">
      <label className="cf-search"><Search size={16} /><span className="sr-only">Search employers</span>
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search employers" />
      </label>
      <label>Country<select value={country} onChange={event => setCountry(event.target.value)}>
        <option value="">All countries</option>{countries.map(item => <option key={item}>{item}</option>)}
      </select></label>
      <label>Documented local policy or practice<select value={benefit} onChange={event => setBenefit(event.target.value)}>
        <option value="">All topics</option>{SIGNALS.map(signal => <option value={signal.key} key={signal.key}>{signal.label}</option>)}
      </select></label>
    </div>
    <p className="cf-directory-note" aria-live="polite">{records.length} employer {records.length === 1 ? 'record' : 'records'} · Alphabetical order</p>
    <div className="cf-directory-table">
      <div className="cf-table-head cf-policy-grid"><span>Employer and country</span><span>Local evidence</span><span>Last reviewed</span></div>
      {records.map(record => {
        const local = record.findings.filter(f => record.documentedLocalSignals.includes(f.key));
        const shown = benefit ? local.filter(f => f.key === benefit) : local.slice(0, 3);
        return <Link className="cf-company-row cf-policy-grid" to={`/companies/${record.id}`} key={record.id}>
          <span><b>{record.name}</b><small>{record.country} · {record.industry}</small></span>
          <span>{shown.length ? shown.map(f => f.label).join(' · ') : 'Local policy details awaiting confirmation'}</span>
          <span className="cf-review-date"><ReviewTag label={profileReviewLabel(record)} />{record.researchReview?.reviewed_at && <time dateTime={record.researchReview.reviewed_at}>{record.researchReview.reviewed_at}</time>}</span><ArrowRight aria-hidden="true" size={16} />
        </Link>;
      })}
      {!records.length && <div className="cf-empty"><p>No matching documented policy yet.</p><span>Try another country or topic.</span></div>}
    </div>
  </div></section>;
}

export function IndexLanding() {
  return <Layout>
    <section className="cf-hero"><div className="cf-frame cf-hero-grid">
      <div className="cf-hero-copy">
        <p className="cf-eyebrow">Employer policy research</p><h1>Which benefits apply where you work?</h1>
        <p className="cf-lede">Find the policy for an employer in your country. See the terms we found, who is covered and when we checked the source.</p>
        <div className="cf-actions"><a className="cf-button" href="#directory">Explore employers <ArrowRight size={16} /></a>
          <Link className="cf-text-link" to="/methodology">How we review policies</Link></div>
      </div>
      <EvidenceMap />
    </div></section>
    <DirectoryBlock />
  </Layout>;
}

export function IndexDirectory() {
  return <Layout><section className="cf-page-head"><div className="cf-frame">
    <h1>Employer policy directory</h1>
    <p>Choose a country and see the local policies Carefolio has documented. Each record links to its sources and identifies questions that still need an answer.</p>
  </div></section><DirectoryBlock /></Layout>;
}

function PolicyList({ title, findings }: { title: string; findings: PolicyFinding[] }) {
  if (!findings.length) return null;
  return <section className="cf-signal-group cf-policy-list"><h2>{title}</h2>{findings.map(f =>
    <article className="cf-policy-finding" key={f.key}>
      <h3>{f.label} <ReviewTag label={f.state === 'reported' ? 'Self-reported' : 'Reviewed'} /></h3>
      {f.state === 'minimum' && <strong>Documented minimum · full entitlement unresolved</strong>}
      {f.note && f.state !== 'reported' && <p>{f.note}</p>}
      {f.state === 'reported' && <p>Reported by an employee. Employer policy verification is pending.</p>}
      <small>{f.locations.join(', ') || 'Scope awaiting confirmation'} · {f.eligible ? `Eligible group: ${f.eligible}` : 'Ask the employer whether your role qualifies'}
        {f.reviewed && f.state !== 'reported' && <> · Reviewed <time dateTime={f.reviewed}>{f.reviewed}</time></>}</small>
      {f.url && f.state !== 'reported' && <a href={f.url} rel="noreferrer" target="_blank">Read source <ExternalLink size={13} /></a>}
    </article>)}</section>;
}

export function CompanyEvidencePage({ record }: { record: ScoredIndexRecord }) {
  const find = (...states: PolicyFinding['state'][]) => record.findings.filter(finding => states.includes(finding.state));
  const local = find('local', 'minimum');
  const unknown = find('unresolved');
  const review = record.researchReview;
  const maternityPay = record.maternityPayPolicy;
  return <Layout>
    <section className="cf-company-head"><div className="cf-frame">
      <Link className="cf-back" to="/directory">← Employer directory</Link>
      <p className="cf-eyebrow">{record.industry} · {record.country}</p><h1>{record.name}</h1>
      <p><ReviewTag label={profileReviewLabel(record)} /> Policy evidence for {record.country}{review?.reviewed_at && <> · Last source check <time dateTime={review.reviewed_at}>{review.reviewed_at}</time></>}</p>
    </div></section>
    <section className="cf-company-body"><div className="cf-frame cf-company-columns">
      <div>
        {maternityPay && <section className="cf-signal-group cf-policy-list">
          <h2>Maternity pay phases · {maternityPay.market}</h2>
          <p>{maternityPay.eligibility}</p>
          <small>Reviewed <time dateTime={maternityPay.reviewed_at}>{maternityPay.reviewed_at}</time></small>
          {maternityPay.phases.map(phase => <article className="cf-policy-finding" key={phase.label + phase.duration}>
            <h3>{phase.label}</h3>
            <p>{phase.duration} · {phase.pay}</p>
            <a href={phase.source_url} rel="noreferrer" target="_blank">Read source <ExternalLink size={13} /></a>
          </article>)}
          {maternityPay.note && <p>{maternityPay.note}</p>}
        </section>}
        {local.length ? <PolicyList title="Documented local policies and practices" findings={local} />
          : <><h2>Local policy evidence</h2><p>Carefolio is still verifying the local terms for this employer.</p></>}
        <PolicyList title="Group or other-market evidence" findings={find('otherScope')} />
        <PolicyList title="Employee reports awaiting policy verification" findings={find('reported')} />
        <PolicyList title="Documented exclusions" findings={find('unavailable')} />
        {!!unknown.length && <details className="cf-policy-details"><summary>Awaiting review · {unknown.length} topics</summary>
          <p>Carefolio hasn’t confirmed these topics for {record.name} in {record.country}. If you have a current local policy, <Link to={reportLink(record)}>share it for review</Link>.</p>
          <ul>{unknown.map(f => <li key={f.key}>{f.label}{f.url && <>
            {f.note && <p>{f.note.replace(/^Unresolved; not evidence of absence\.\s*/i, '')}</p>}
            <a href={f.url} target="_blank" rel="noreferrer">Source reviewed <ExternalLink size={13} /></a>
          </>}</li>)}</ul>
        </details>}
      </div>
      <aside className="cf-evidence-aside">
        {record.publicGuide && <section className="cf-guide"><h2>Public Benefits Guide</h2>
          <p>{record.publicGuide.market} · {record.publicGuide.eligibility}.</p><p>{record.publicGuide.terms}</p>
          <a href={record.publicGuide.source_url} target="_blank" rel="noreferrer">Read the employer guide <ExternalLink size={13} /></a>
          <small>Reviewed {record.publicGuide.reviewed_at}. Publication credit adds zero research points.</small></section>}
        <details className="cf-policy-details"><summary>View Care Score calculation</summary>
          <h2>{record.score} evidence points out of {MAX_RAW_TOTAL}</h2>
          <p>Version {CARE_SCORE_VERSION} counts the evidence on file. Additional sources can change the total even when a policy stays the same.</p>
          {review && <p>{review.source_supported_points} points supported by public sources · {review.employee_reported_points} from employee reports.
            {' '}{review.unresolved_signals} of {SIGNALS.length} topics still require verification.</p>}
          {record.signals.map(signal => <div className="cf-signal-row" key={signal.key}>
            <span>{signal.label}</span><b>{signal.earned} <small>/ {signal.weight}</small></b>
          </div>)}
          <Link to="/methodology">Read the methodology</Link>
        </details>
        <Link to={reportLink(record)}>Ask a question or report a policy <ArrowRight size={14} /></Link>
      </aside>
    </div></section>
  </Layout>;
}

export function CompanyRoute() { const { id } = useParams(); const record = scoredIndexRecords.find((item) => item.id === id); return record ? <CompanyEvidencePage record={record} /> : <IndexDirectory />; }

export function MethodologyPage() { return <Layout><section className="cf-page-head"><div className="cf-frame"><p className="cf-eyebrow">Care Score v{CARE_SCORE_VERSION}</p><h1>The complete methodology</h1><p>The Care Score is a deterministic calculation. Care Score = round(earned points ÷ {MAX_RAW_TOTAL} × 100). The calculation can include a documented minimum or a labelled employee report. A missing finding adds zero points. The leave calculation uses duration only, so the profile gives the pay rate separately when available. Use the source and its scope to assess a benefit.</p></div></section><section className="cf-method-grid"><div className="cf-frame">{GROUPS.map((group, groupIndex) => <section key={group}><header><span style={{ background: signalColors[groupIndex] }}>{String(groupIndex + 1).padStart(2, '0')}</span><h2>{group}</h2></header>{SIGNALS.filter((signal) => signal.group === group).map((signal) => <div className="cf-method-signal" key={signal.key}><span>{signal.label}</span><b>{signal.weight} pts</b></div>)}</section>)}</div></section><section className="cf-method-rules"><div className="cf-frame"><div><p>Maternity leave: 26+ employer-paid weeks = 12 points; 16+ = 9; 12+ = 6; more than zero = 3. Paternity leave: 16+ employer-paid weeks = 8 points; 8+ = 6; 4+ = 4; more than zero = 2. Women in leadership: 50%+ = 8 points; 40%+ = 6; 30%+ = 4; more than zero = 2. Statutory leave is recorded as country context, not employer generosity.</p><p className="cf-eyebrow">Review rule</p><h2>Evidence can change inputs. It cannot change the formula.</h2></div><ol><li>We collect country- and entity-specific employer sources or labelled employee evidence.</li><li>A reviewer checks the claim, eligibility and whether it exceeds the legal minimum.</li><li>Unknown claims remain unknown and earn zero; they are never presented as confirmed absence.</li><li>Open the calculation on an employer profile to see how many points come from public sources and employee reports.</li></ol></div></section><section className="cf-disclaimer"><div className="cf-frame"><p>{evidenceDisclaimer}</p></div></section></Layout>; }

export function CorrectionsPage() {
  const params = new URLSearchParams(useLocation().search);
  const context = (key: string) => (params.get(key) ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, 180);
  const company = context('company');
  const country = context('country');
  const topic = context('topic');
  const [kind, setKind] = useState('Policy or correction');
  const subject = [kind, company, country].filter(Boolean).join(' · ');
  const prompt = kind === 'Question' ? 'My question' : kind === 'Firsthand report' ? 'What I experienced' : 'Policy terms or correction';
  const body = [`Employer: ${company}`, `Country: ${country}`, `Benefit: ${topic}`, '', prompt + ': ', 'Policy link or effective date, if known: '].join('\r\n');
  const href = 'mailto:evidence@carefolio.io?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  return <Layout>
    <section className="cf-page-head"><div className="cf-frame">
      <h1>Ask a question or report a policy</h1>
      <p>Share a policy, tell us about your experience or ask which terms apply to you.</p>
    </div></section>
    <section className="cf-corrections"><div className="cf-frame cf-corrections-grid">
      <div><h2>Contact the research team</h2>
        {(company || country || topic) && <p>{[company, country, topic].filter(Boolean).join(' · ')}</p>}
        <label>What would you like to send?
          <select className="cf-report-kind" value={kind} onChange={event => setKind(event.target.value)}>
            <option>Policy or correction</option><option>Firsthand report</option><option>Question</option>
          </select>
        </label>
        <a className="cf-button" href={href}>Open email draft <ArrowRight size={16} /></a>
        <p>You can also write to <a href="mailto:evidence@carefolio.io">evidence@carefolio.io</a>.</p>
      </div>
      <div><h2>How we review reports</h2>
        <p>Include the employer, country and benefit. A dated handbook or a public policy link helps us check who qualifies.</p>
        <p>Our team reviews submissions before updating a public record. Firsthand accounts carry a “Self-reported” label while we check the policy. “Reviewed” means we checked a source for the scope shown.</p>
      </div>
    </div></section>
  </Layout>;
}


export function EvidenceAdmin() { return <Layout><section className="cf-page-head cf-admin-head"><div className="cf-frame"><p className="cf-eyebrow">Private workspace</p><h1>Monthly evidence review</h1><p>Use this protected route to review sources, confirm scope and publish a recalculated result. Featured placement is not an evidence state and is never part of this workflow.</p></div></section><section className="cf-admin-workbench"><div className="cf-frame"><div className="cf-admin-tools"><b>Review queue · August 2026</b><button>Export review ledger</button></div>{scoredIndexRecords.map((record) => <article key={record.id}><div><span className="cf-status">{record.status}</span><h2>{record.name}</h2><p>{record.sources.length} public sources · last reviewed {record.lastReviewed}</p></div><ScoreMark score={record.score} compact /><div className="cf-admin-actions"><button>Open evidence</button><button className="primary">Start review</button></div></article>)}</div></section></Layout>; }

export function AdminAccessPage() { return <Layout><section className="cf-page-head cf-admin-head"><div className="cf-frame"><p className="cf-eyebrow">Evidence administration</p><h1>Private review workspace</h1><p>Evidence review is an internal function. This localhost preview preserves the protected route but does not include a client-side sign-in or a public administrator account.</p></div></section><section className="cf-corrections"><div className="cf-frame cf-corrections-grid"><div><h2>Production access</h2><p>Connect this route to the repository’s approved server-side identity provider before publishing. Care Scores must only be updated through an authenticated evidence review.</p></div><div><h2>Public route</h2><p>Employers and researchers should use the corrections process to supply sources. It does not grant administrative access or change a score automatically.</p><Link className="cf-button" to="/corrections">View corrections process <ArrowRight size={16} /></Link></div></div></section></Layout>; }
