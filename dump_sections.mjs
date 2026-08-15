import fs from 'fs';

const code = fs.readFileSync('/tmp/full_app_code.js', 'utf8');

// Let's split by component boundaries or look at each component
// Let's write a script to print each component in full
const markers = [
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

for (let i = 0; i < markers.length; i++) {
  const current = markers[i];
  const next = markers[i + 1];
  const startIdx = code.indexOf(current);
  const endIdx = next ? code.indexOf(next) : code.length;
  
  if (startIdx !== -1) {
    const chunk = code.substring(Math.max(0, startIdx - 500), endIdx !== -1 ? endIdx : startIdx + 8000);
    const cleanName = current.replace(/[\/\.]/g, '_') + '.txt';
    fs.writeFileSync(`/tmp/${cleanName}`, chunk);
    console.log(`Saved /tmp/${cleanName} (length: ${chunk.length})`);
  }
}
