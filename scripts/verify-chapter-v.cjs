const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const pageDesk = await browser.newPage();
  await pageDesk.setViewport({ width: 1280, height: 800 });
  await pageDesk.goto('http://localhost:5173', { waitUntil: 'networkidle0' });

  // Open invitation first
  await pageDesk.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes('OPEN MY BIRTHDAY INVITATION') || x.textContent.includes('MAKE A WISH'));
    if (b) b.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await pageDesk.evaluate(() => {
    const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes('OPEN MY BIRTHDAY INVITATION'));
    if (b) b.click();
  });
  await new Promise(r => setTimeout(r, 1000));

  await pageDesk.evaluate(() => {
    const el = document.getElementById('celebration');
    if (el) el.scrollIntoView({ block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await pageDesk.screenshot({
    path: 'C:/Users/IZONE 194/.gemini/antigravity/brain/7fed35c5-b91c-427b-b73d-bd38a0e16849/chapter_v_desktop_verified.png'
  });

  await browser.close();
  console.log('Desktop celebration screenshot captured');
})();
