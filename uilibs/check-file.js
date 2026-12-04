const fs = require('fs');
const content = fs.readFileSync('src/components/site/ProductDetailClient.tsx', 'utf8');
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('day delivery') || line.includes('Nigeria')) {
    console.log(i+1, JSON.stringify(line));
  }
});