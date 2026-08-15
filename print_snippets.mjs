import fs from 'fs';

const files = [
  'Navbar', 'Footer', 'QuoteForm', 'CTABanner', 'Home', 'Services', 'ServiceDetail', 'About', 'Gallery', 'Reviews', 'Contact', 'Quote', 'App'
];

for (const name of files) {
  const content = fs.readFileSync(`/tmp/src_${name.startsWith('Navbar') || name.startsWith('Footer') || name.startsWith('QuoteForm') || name.startsWith('CTABanner') ? 'components' : name === 'App' ? '' : 'pages'}_${name}_tsx.js`, 'utf8');
  console.log(`\n================== ${name} ==================`);
  console.log(content.slice(0, 1500));
}
