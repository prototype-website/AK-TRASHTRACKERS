import fs from 'fs';

console.log('--- HOME.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_Home_tsx.txt', 'utf8'));

console.log('--- SERVICES.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_Services_tsx.txt', 'utf8'));

console.log('--- SERVICEDETAIL.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_ServiceDetail_tsx.txt', 'utf8'));

console.log('--- ABOUT.TSX ---');
console.log(fs.readFileSync('/tmp/src_pages_About_tsx.txt', 'utf8'));
