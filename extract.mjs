import fs from 'fs';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Find all image references
const imgRegex = /["'`]([^"'`\s]+\.(?:jpg|jpeg|png|webp|svg|gif))["'`]/gi;
let m;
const imgs = new Set();
while ((m = imgRegex.exec(code)) !== null) {
  imgs.add(m[1]);
}
console.log('Images found:', Array.from(imgs));

// Check index.html of the reference site
