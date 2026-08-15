const fs = require('fs');

const code = fs.readFileSync('/tmp/reference_bundle.js', 'utf8');

// Find all image references
const imgRegex = /["'`]([^"'`\s]+\.(?:jpg|jpeg|png|webp|svg|gif))["'`]/gi;
let m;
const imgs = new Set();
while ((m = imgRegex.exec(code)) !== null) {
  imgs.add(m[1]);
}
console.log('Images found:', Array.from(imgs));

// Let's also check the CSS for font imports, custom styles, colors, etc.
const css = fs.readFileSync('/tmp/reference_bundle.css', 'utf8');
console.log('\nCSS snippet (first 1000 chars):');
console.log(css.slice(0, 1000));
