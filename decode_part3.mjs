import fs from 'fs';

console.log('--- GALLERY.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_Gallery_tsx.txt', 'utf8'));

console.log('--- REVIEWS.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_Reviews_tsx.txt', 'utf8'));

console.log('--- CONTACT.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_Contact_tsx.txt', 'utf8'));

console.log('--- QUOTE.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_Quote_tsx.txt', 'utf8'));

console.log('--- APP.TSX ---');
console.log(fs.readFileSync('/tmp/src_App_tsx.txt', 'utf8'));
