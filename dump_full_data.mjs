import fs from 'fs';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Find all JSON / array definitions in the application part of code (around index 350000 to end)
const appPart = code.substring(340000);

// Search for items like {id:, name:, slug:, description:, etc.}
const objMatches = appPart.match(/\{id:[^\{\}]+slug:[^\{\}]+\}/g) || [];
console.log('Object matches with slug:', objMatches);

// Let's find arrays with objects
const serviceMatches = appPart.match(/\[\{id:1[^\;]+\]/g) || [];
console.log('Array matches with id:1:', serviceMatches.slice(0, 5));

// Let's write out the full application code so we can read it directly
fs.writeFileSync('/tmp/full_app_code.js', appPart);
console.log('Saved /tmp/full_app_code.js of length', appPart.length);
