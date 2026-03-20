const https = require('https');

https.get('https://www.fabricasdecultura.org.br/iguape/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    // Simple regex to find event cards
    const events = [];
    const eventRegex = /<div class="box-event">.*?<img.*?src="(.*?)".*?<h3.*?>(.*?)<\/h3>.*?<div class="date.*?>(.*?)<\/div>.*?<div class="description.*?>(.*?)<\/div>/gs;
    
    // Let's just print out the raw HTML of the events section if regex fails
    const sectionMatch = data.match(/<div class="list-events">(.*?)<\/section>/s);
    if (sectionMatch) {
      console.log(sectionMatch[1].substring(0, 2000));
    } else {
      console.log("Section not found. Printing some HTML:");
      console.log(data.substring(0, 1000));
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
