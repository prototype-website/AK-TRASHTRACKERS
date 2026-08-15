import fs from 'fs';

// Let's read and print the navbar, footer, quote form, CTA banner
console.log('--- NAVBAR ---');
console.log(fs.readFileSync('/tmp/src_components_Navbar_tsx.txt', 'utf8'));

console.log('--- FOOTER ---');
console.log(fs.readFileSync('/tmp/src_components_Footer_tsx.txt', 'utf8'));

console.log('--- QUOTE FORM ---');
console.log(fs.readFileSync('/tmp/src_components_QuoteForm_tsx.txt', 'utf8'));

console.log('--- CTA BANNER ---');
console.log(fs.readFileSync('/tmp/src_components_CTABanner_tsx.txt', 'utf8'));
