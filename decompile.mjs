import fs from 'fs';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Let's find initial data or API mocks / default fallback data for services, reviews, gallery, etc.
// In the bundle, let's look for arrays containing service objects or data
const script = `
// search for data objects like initialServices, services array, testimonials, etc.
`;

// Let's extract sections from index 355000 to end
const appSection = code.substring(355000);
fs.writeFileSync('/tmp/app_clean_bundle.js', appSection);
console.log('Saved /tmp/app_clean_bundle.js');
