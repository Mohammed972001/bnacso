const https = require('https');
https.get('https://unsplash.com/napi/search/photos?query=saudi+man&per_page=10', (res) => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(body);
      parsed.results.slice(0, 3).forEach(r => console.log(r.urls.regular));
    } catch(e) { console.error('Error parsing JSON:', e.message); }
  });
}).on('error', e => console.error(e));
