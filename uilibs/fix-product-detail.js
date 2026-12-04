const fs = require('fs');
let content = fs.readFileSync('src/components/site/ProductDetailClient.tsx', 'utf8');

// Fix delivery text (handle both en-dash and hyphen)
content = content.replace(/2[–\-]5 day delivery/g, 'Up to 14 day delivery');

// Fix UK → Nigeria text (the right arrow got corrupted)
content = content.replace(/UK [\s\S]? Nigeria/g, 'UK → Nigeria');

fs.writeFileSync('src/components/site/ProductDetailClient.tsx', content);
console.log('Fixed ProductDetailClient.tsx');