import fs from 'fs';
import { execSync } from 'child_process';

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Match all `/images/...` paths
const matches = code.match(/\/images\/[a-zA-Z0-9_\-]+\.(?:jpg|jpeg|png|webp|svg)/g) || [];
const uniqueImages = [...new Set(matches)];
console.log('All /images/ matches:', uniqueImages);

// Also let's search gallery-1, gallery-2, etc. or service-...
for (let i = 1; i <= 20; i++) {
  uniqueImages.push(`/images/gallery-${i}.jpg`);
  uniqueImages.push(`/images/service-${i}.jpg`);
}
const serviceNames = [
  'residential', 'commercial', 'construction', 'estate', 'appliance', 'furniture', 'yard', 'demolition', 'cleanout', 'dumpster', 'garage', 'eviction'
];
for (const s of serviceNames) {
  uniqueImages.push(`/images/service-${s}.jpg`);
  uniqueImages.push(`/images/${s}.jpg`);
}

const finalUnique = [...new Set(uniqueImages)];
fs.mkdirSync('public/images', { recursive: true });

for (const imgPath of finalUnique) {
  try {
    const filename = imgPath.replace('/images/', '');
    const url = `https://ak-trashtrackers.vercel.app${imgPath}`;
    console.log(`Checking ${url}...`);
    execSync(`curl -s -f -o public/images/${filename} ${url}`);
    const stats = fs.statSync(`public/images/${filename}`);
    if (stats.size > 500) {
      console.log(`✓ Downloaded ${filename} (${stats.size} bytes)`);
    } else {
      fs.unlinkSync(`public/images/${filename}`);
    }
  } catch (e) {
    // not found
  }
}
