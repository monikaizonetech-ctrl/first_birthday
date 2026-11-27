import http from 'http';
import fs from 'fs';
import path from 'path';

function checkUrl(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      resolve({ status: res.statusCode, length: res.headers['content-length'] });
    }).on('error', (err) => {
      resolve({ status: 500, error: err.message });
    });
  });
}

async function verifyAll() {
  console.log('Testing Vite server at http://localhost:5173/ ...');
  const indexRes = await checkUrl('http://localhost:5173/');
  console.log(`Index page HTTP status: ${indexRes.status}`);

  if (indexRes.status !== 200) {
    console.error('Vite server not responding with 200');
    process.exit(1);
  }

  // Scan public directory for all images and verify HTTP 200 on Vite
  const publicDir = 'public';
  const assetsToCheck = [];

  function scan(dir) {
    const list = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of list) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) {
        scan(full);
      } else {
        const rel = full.replace(/^public[\\\/]/, '').replace(/\\/g, '/');
        assetsToCheck.push('/' + rel);
      }
    }
  }
  scan(publicDir);

  console.log(`Verifying ${assetsToCheck.length} static assets over HTTP...`);
  let failCount = 0;
  for (const asset of assetsToCheck) {
    const res = await checkUrl(`http://localhost:5173${asset}`);
    if (res.status !== 200) {
      console.error(`❌ HTTP ${res.status}: ${asset}`);
      failCount++;
    }
  }

  if (failCount === 0) {
    console.log(`✅ ALL ${assetsToCheck.length} assets return HTTP 200 OK!`);
  } else {
    console.error(`❌ ${failCount} assets failed to load over HTTP.`);
    process.exit(1);
  }
}

verifyAll();
