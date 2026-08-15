import fs from 'fs';

const code = fs.readFileSync('/tmp/full_app_code.js', 'utf8');

// Let's find all function definitions, constants, and exports
// Let's find all URLs, strings, data structures
// Look for `fetch("/api/` or similar API endpoints
const apiCalls = code.match(/\/api\/[a-zA-Z0-9_\-\/]+/g) || [];
console.log('API calls found in code:', [...new Set(apiCalls)]);

// Let's find all string literals
const literals = [];
const litRegex = /"([^"\\]*(\\.[^"\\]*)*)"/g;
let m;
while ((m = litRegex.exec(code)) !== null) {
  if (m[1].length > 10) literals.push(m[1]);
}
console.log('Sample literals:', literals.slice(0, 30));
