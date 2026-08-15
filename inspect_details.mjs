import fs from 'fs';

const files = [
  'src_components_Navbar_tsx.txt',
  'src_components_Footer_tsx.txt',
  'src_components_QuoteForm_tsx.txt',
  'src_components_CTABanner_tsx.txt',
  'src_pages_Home_tsx.txt',
  'src_pages_Services_tsx.txt',
  'src_pages_ServiceDetail_tsx.txt',
  'src_pages_About_tsx.txt',
  'src_pages_Gallery_tsx.txt',
  'src_pages_Reviews_tsx.txt',
  'src_pages_Contact_tsx.txt',
  'src_pages_Quote_tsx.txt',
  'src_App_tsx.txt'
];

for (const f of files) {
  const content = fs.readFileSync(`/tmp/${f}`, 'utf8');
  console.log(`\n================== ${f} ==================`);
  console.log(content);
}
