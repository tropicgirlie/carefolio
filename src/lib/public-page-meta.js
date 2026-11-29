const home = {
  title: 'Employer policies by country | Carefolio Index',
  description: 'Explore employer benefits by country. Read the terms, eligibility, source and review date for each documented policy.',
};

export function publicPageMeta(path, company) {
  if (company) return {
    title: `${company.name} · ${company.country} employer policies | Carefolio`,
    description: `Read policy evidence for ${company.name} in ${company.country}, including eligibility, source links and topics still to verify.`,
  };
  if (path === '/directory') return {
    title: 'Employer policy directory | Carefolio Index',
    description: 'Find local employer policies by country and benefit, with direct sources and review dates.',
  };
  if (path === '/methodology') return {
    title: 'How Carefolio reviews employer policies | Carefolio Index',
    description: 'See how Carefolio reviews local policy evidence, labels unresolved findings and calculates its 16-signal research score.',
  };
  if (path === '/corrections') return {
    title: 'Submit a policy correction | Carefolio Index',
    description: 'Send Carefolio an updated policy source, employing entity and country for review.',
  };
  return home;
}
