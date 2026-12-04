const fs = require('fs');
const buffer = fs.readFileSync('src/components/site/ProductDetailClient.tsx');

// Fix corrupted en-dash (–) sequences
// Corrupted: c3a2 e282ac e2809c (â€“) -> Correct: e28093 (–)
const corruptedEndash = Buffer.from([0xc3, 0xa2, 0xe2, 0x82, 0xac, 0xe2, 0x80, 0x9c]);
const correctEndash = Buffer.from([0xe2, 0x80, 0x93]);

// Fix corrupted right arrow (→) sequences  
// Corrupted: c3a2 e280a0 e2809d (â†”) -> Correct: e28692 (→)
const corruptedArrow = Buffer.from([0xc3, 0xa2, 0xe2, 0x80, 0xa0, 0xe2, 0x80, 0x9d]);
const correctArrow = Buffer.from([0xe2, 0x86, 0x92]);

let fixed = buffer;
let count1 = 0, count2 = 0;

// Replace all occurrences
while (true) {
  const idx = fixed.indexOf(corruptedEndash);
  if (idx === -1) break;
  fixed = Buffer.concat([fixed.slice(0, idx), correctEndash, fixed.slice(idx + corruptedEndash.length)]);
  count1++;
}

while (true) {
  const idx = fixed.indexOf(corruptedArrow);
  if (idx === -1) break;
  fixed = Buffer.concat([fixed.slice(0, idx), correctArrow, fixed.slice(idx + corruptedArrow.length)]);
  count2++;
}

console.log(`Fixed ${count1} en-dashes, ${count2} arrows`);

// Now also replace "2–5 day delivery" with "Up to 14 day delivery"
const oldDelivery = Buffer.from('2\u20135 day delivery', 'utf8');
const newDelivery = Buffer.from('Up to 14 day delivery', 'utf8');
let count3 = 0;
while (true) {
  const idx = fixed.indexOf(oldDelivery);
  if (idx === -1) break;
  fixed = Buffer.concat([fixed.slice(0, idx), newDelivery, fixed.slice(idx + oldDelivery.length)]);
  count3++;
}
console.log(`Replaced ${count3} delivery texts`);

fs.writeFileSync('src/components/site/ProductDetailClient.tsx', fixed);
console.log('Done!');