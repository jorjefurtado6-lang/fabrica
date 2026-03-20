const https = require('https');

https.get('https://www.fabricasdecultura.org.br/iguape/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const fs = require('fs');
    fs.writeFileSync('events.html', data);
    console.log('Saved to events.html');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
