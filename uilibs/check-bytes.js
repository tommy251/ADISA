const fs = require('fs');
const content = fs.readFileSync('src/components/site/ProductDetailClient.tsx', 'utf8');
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('day delivery') || line.includes('Nigeria')) {
    console.log('Line', i+1);
    console.log('  Raw:', JSON.stringify(line));
    // Check for specific unicode chars
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      const code = line.charCodeAt(j);
      if (code > 127) {
        console.log(`  Char ${j}: "${char}" = U+${code.toString(16).toUpperCase().padStart(4,'0')}`);
      }
    }
    console.log('');
  }
});