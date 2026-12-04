const fs = require('fs');
let content = fs.readFileSync('src/components/site/ProductDetailClient.tsx', 'utf8');

// Fix delivery text - the en-dash is actual char (U+2013)
content = content.replace(/2\u20135 day delivery/g, 'Up to 14 day delivery');

// Fix UK → Nigeria - the right arrow is actual char (U+2192)
content = content.replace(/UK \u2192 Nigeria/g, 'UK → Nigeria');

fs.writeFileSync('src/components/site/ProductDetailClient.tsx', content);
console.log('Fixed ProductDetailClient.tsx');