const fs = require('fs');
const content = fs.readFileSync('src/components/site/ProductDetailClient.tsx', 'utf8');

// Check if fixes are in place
console.log('Has "Up to 14 day delivery":', content.includes('Up to 14 day delivery'));
console.log('Has "UK → Nigeria":', content.includes('UK → Nigeria'));

// Check for old patterns
console.log('Has en-dash delivery:', content.includes('2\u20135 day delivery'));
console.log('Has right arrow:', content.includes('UK \u2192 Nigeria'));

// Show lines around the delivery text
const idx = content.indexOf('day delivery');
if (idx > 0) {
  console.log('\nContext around "day delivery":');
  console.log(content.substring(idx - 100, idx + 100));
}