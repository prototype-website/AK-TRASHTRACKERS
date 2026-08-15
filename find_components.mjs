import fs from 'fs';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Let's find each file by searching for Vite source tag comments or markers like `src/pages/...`
// In Vite debug builds, components often have JSX Dev tags or source locations.
// Let's write a script to find functions that correspond to the pages and components.

const files = [
  'src/components/Navbar.tsx',
  'src/components/Footer.tsx',
  'src/components/QuoteForm.tsx',
  'src/components/CTABanner.tsx',
  'src/pages/Home.tsx',
  'src/pages/Services.tsx',
  'src/pages/ServiceDetail.tsx',
  'src/pages/About.tsx',
  'src/pages/Gallery.tsx',
  'src/pages/Reviews.tsx',
  'src/pages/Contact.tsx',
  'src/pages/Quote.tsx',
  'src/App.tsx'
];

for (const file of files) {
  console.log(`\n========================================`);
  console.log(`Searching references for ${file}:`);
  let idx = 0;
  while ((idx = code.indexOf(file, idx)) !== -1) {
    // print a snippet around this index
    const start = Math.max(0, idx - 150);
    const end = Math.min(code.length, idx + 250);
    console.log(`--- Match at ${idx} ---`);
    console.log(code.substring(start, end));
    idx += file.length;
    break; // first match is enough for now
  }
}
