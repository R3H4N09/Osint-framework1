// Step text and principles are verbatim from the PDF.
// "categories" is a suggested starting point added by this app, and the page says so.
export const steps = [
  { name: 'Define', text: 'Write one clear research question and set boundaries.', categories: [] },
  { name: 'Discover', text: 'Use search, public news and relevant official databases to find initial leads.', categories: ['search', 'news', 'records'] },
  { name: 'Corroborate', text: 'Check the same claim using independent sources and original documents.', categories: ['search', 'media', 'geo'] },
  { name: 'Preserve', text: 'Save source URLs, timestamps, screenshots or archived copies where permitted.', categories: ['archive'] },
  { name: 'Analyse', text: 'Organise findings, map relationships carefully and label uncertainty.', categories: ['analysis'] },
  { name: 'Report', text: 'Present only relevant findings, explain limitations and cite every important claim.', categories: ['analysis'] },
];

export const principles = [
  ['Start with a question', 'Define what you need to establish before opening tools.'],
  ['Use more than one source', 'Cross-check important details with independent sources.'],
  ['Keep an evidence trail', 'Record the URL, date/time accessed and relevant context.'],
  ['State uncertainty', 'Separate confirmed facts, reasonable leads and unknowns.'],
];

export const rules = [
  'Use public information lawfully and respect platform terms, privacy and local law.',
  'Only audit your own accounts, devices and digital footprint, or work with explicit permission.',
  'Do not use this directory to stalk, dox, harass, identify private home addresses, or track a person.',
  'Do not attempt to access private systems, cameras, accounts or networks. Publicly indexed does not mean authorised.',
  'Treat breach, reputation, geolocation and automated scan results as leads—not proof.',
  'Do not upload confidential documents, passwords, private URLs or personal data to public scanning services.',
  'Keep sensitive information out of reports unless there is a clear, lawful need to include it.',
];

export const limitations = 'This is a curated learning directory, not a guarantee that each service is available in every country or that every result is accurate. Free tiers, account requirements, features, terms and URLs can change. Re-check a service before using it in a real investigation. A tool\u2019s output should never be treated as a final conclusion without source review and corroboration.';

export const selectionNote = 'This edition prioritises browser-friendly and widely recognised services. It excludes GitHub-only command-line projects and people-search/doxxing services. A small number of tools offer desktop or data workflows and are labelled accordingly.';
