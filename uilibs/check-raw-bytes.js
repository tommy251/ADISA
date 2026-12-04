const fs = require('fs');
const buffer = fs.readFileSync('src/components/site/ProductDetailClient.tsx'); // Read as raw buffer

// Find the delivery text area
const deliveryIdx = buffer.indexOf(Buffer.from('day delivery', 'utf8'));
if (deliveryIdx > 0) {
  console.log('Bytes around "day delivery":');
  const slice = buffer.slice(deliveryIdx - 20, deliveryIdx + 20);
  console.log('Hex:', slice.toString('hex'));
  console.log('ASCII:', slice.toString('ascii'));
  console.log('UTF-8:', slice.toString('utf8'));
}

// Find UK Nigeria area
const ukIdx = buffer.indexOf(Buffer.from('Nigeria size', 'utf8'));
if (ukIdx > 0) {
  console.log('\nBytes around "Nigeria size":');
  const slice = buffer.slice(ukIdx - 20, ukIdx + 20);
  console.log('Hex:', slice.toString('hex'));
  console.log('ASCII:', slice.toString('ascii'));
  console.log('UTF-8:', slice.toString('utf8'));
}