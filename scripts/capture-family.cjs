const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const el = document.getElementById('family');
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 1200));

  const familyImg = await page.waitForSelector('img[alt="Loving Family Portrait"]');
  await familyImg.screenshot({
    path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/verified_family_photo_render.png'
  });
  
  const familySection = await page.$('#family');
  await familySection.screenshot({
    path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/verified_family_section_render.png'
  });

  await browser.close();
  console.log('Verified screenshots captured successfully!');
})();
