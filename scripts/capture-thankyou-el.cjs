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
  await page.goto('http://localhost:5173', { waitUntil: 'domcontentloaded' });

  // Open invitation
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

  // scroll directly to thankyou section
  await page.evaluate(() => {
    const el = document.getElementById('thankyou');
    if (el) {
      el.scrollIntoView({ behavior: 'instant', block: 'center' });
      // force reveal if needed
      el.querySelectorAll('*').forEach(child => {
        if (child.style && child.style.opacity === '0') {
          child.style.opacity = '1';
          child.style.transform = 'none';
        }
      });
    }
  });
  await new Promise(r => setTimeout(r, 1200));

  const el = await page.$('#thankyou');
  if (el) {
    await el.screenshot({
      path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/chapter_vii_element_screenshot.png'
    });
  }

  await browser.close();
  console.log('Element screenshot taken');
})();
