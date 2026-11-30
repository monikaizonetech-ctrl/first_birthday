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

  const sections = ['celebration', 'gallery', 'thankyou'];
  for (const s of sections) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
    }, s);
    await new Promise(r => setTimeout(r, 1000));
    const secEl = await page.$('#' + s);
    if (secEl) {
      await secEl.screenshot({
        path: `C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/${s}_view.png`
      });
    }
  }
  await browser.close();
  console.log('Captured celebration, gallery, thankyou views!');
})();
