const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  
  // 1. 1280 x 800 (User's DevTools Resolution)
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded', timeout: 15000 });

  // Open modal if present
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes('OPEN MY BIRTHDAY INVITATION') || x.textContent.includes('MAKE A WISH'));
    if (b) b.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes('OPEN MY BIRTHDAY INVITATION'));
    if (b) b.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  // Capture Chapter VII at 1280x800
  await page.evaluate(() => {
    const el = document.getElementById('thankyou');
    if (el) el.scrollIntoView({ block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1200));
  const ty1280 = await page.$('#thankyou');
  if (ty1280) {
    await ty1280.screenshot({
      path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/thankyou_1280x800_verified.png'
    });
    console.log('Saved thankyou_1280x800_verified.png');
  }

  // Capture Chapter V at 1280x800
  await page.evaluate(() => {
    const el = document.getElementById('celebration');
    if (el) el.scrollIntoView({ block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1200));
  const cel1280 = await page.$('#celebration');
  if (cel1280) {
    await cel1280.screenshot({
      path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/celebration_1280x800_verified.png'
    });
    console.log('Saved celebration_1280x800_verified.png');
  }

  // 2. Mobile 390x844
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => {
    const el = document.getElementById('thankyou');
    if (el) el.scrollIntoView({ block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1000));
  const tyMob = await page.$('#thankyou');
  if (tyMob) {
    await tyMob.screenshot({
      path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/thankyou_mobile_verified.png'
    });
    console.log('Saved thankyou_mobile_verified.png');
  }

  await page.evaluate(() => {
    const el = document.getElementById('celebration');
    if (el) el.scrollIntoView({ block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1000));
  const celMob = await page.$('#celebration');
  if (celMob) {
    await celMob.screenshot({
      path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/celebration_mobile_verified.png'
    });
    console.log('Saved celebration_mobile_verified.png');
  }

  await browser.close();
  console.log('All verification screenshots complete.');
})();
