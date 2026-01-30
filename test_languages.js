const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3002,
  path: '/api/languages',
  method: 'GET',
  timeout: 10000
};

const req = http.request(options, res => {
  console.log('STATUS', res.statusCode);
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log(JSON.stringify(parsed, null, 2));
    } catch (e) {
      console.log('RAW RESPONSE:', data);
    }
  });
});

req.on('timeout', () => {
  console.error('REQUEST TIMEOUT');
  req.abort();
});

req.on('error', err => {
  console.error('REQUEST ERROR', err && err.message ? err.message : err);
});

req.end();
