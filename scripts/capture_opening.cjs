const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  
  // 1280 x 800 (User's DevTools Resolution)
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await new Promise(r => setTimeout(r, 1500));

  await page.screenshot({
    path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/opening_updated_verified.png'
  });
  console.log('Saved opening_updated_verified.png');

  await browser.close();
})();
