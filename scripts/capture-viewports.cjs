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
    const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes('OPEN MY BIRTHDAY INVITATION') || x.textContent.includes('MAKE A WISH'));
    if (b) b.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes('OPEN MY BIRTHDAY INVITATION'));
    if (b) b.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  for (const s of ['celebration', 'gallery', 'thankyou']) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: 'start' });
    }, s);
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({
      path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/' + s + '_viewport_top.png'
    });
  }
  await browser.close();
  console.log('Viewport screenshots taken');
})();
