import fs from 'fs';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Let's write a script that looks for initialServices, initialReviews, initialGallery, initialFaqs or whatever variable names were bundled
// We can search for strings like "Residential Junk Removal", "Commercial Junk Removal", "Houston", "346-709-8368", "Same-Day", etc.

console.log('Searching services array...');
const sIdx = code.indexOf('Residential Junk Removal');
if (sIdx !== -1) {
  console.log('--- Services context ---');
  console.log(code.substring(sIdx - 500, sIdx + 2500));
}

console.log('\nSearching reviews / gallery / team...');
const rIdx = code.indexOf('Houston, TX');
if (rIdx !== -1) {
  console.log('--- Location/Contact context ---');
  console.log(code.substring(rIdx - 500, rIdx + 1500));
}
