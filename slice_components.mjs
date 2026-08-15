import fs from 'fs';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Function to find code around data-source-loc
function getCodeSection(file) {
  const matches = [];
  let pos = 0;
  while ((pos = code.indexOf(file, pos)) !== -1) {
    matches.push(pos);
    pos += file.length;
  }
  if (matches.length === 0) return null;
  const first = matches[0];
  const last = matches[matches.length - 1];
  const start = Math.max(0, first - 3000);
  const end = Math.min(code.length, last + 3000);
  return code.substring(start, end);
}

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
  const snippet = getCodeSection(file);
  const outName = file.replace(/[\/\.]/g, '_') + '.js';
  fs.writeFileSync(`/tmp/${outName}`, snippet || '');
  console.log(`Saved /tmp/${outName} (${snippet ? snippet.length : 0} bytes)`);
}
