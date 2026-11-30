const puppeteer = require('puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    channel: 'chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });

  // 1. Verify left & right bows are 100% stationary
  await new Promise(r => setTimeout(r, 1500));
  const b1 = await page.evaluate(() => {
    const l = document.querySelector('g[clipPath*="left-bow"] image') || document.querySelector('g[clip-path*="left-bow"] image');
    const r = document.querySelector('g[clipPath*="right-bow"] image') || document.querySelector('g[clip-path*="right-bow"] image');
    const lr = l ? l.getBoundingClientRect() : null;
    const rr = r ? r.getBoundingClientRect() : null;
    return { leftX: lr?.x, leftY: lr?.y, rightX: rr?.x, rightY: rr?.y };
  });

  await new Promise(r => setTimeout(r, 2000));
  const b2 = await page.evaluate(() => {
    const l = document.querySelector('g[clipPath*="left-bow"] image') || document.querySelector('g[clip-path*="left-bow"] image');
    const r = document.querySelector('g[clipPath*="right-bow"] image') || document.querySelector('g[clip-path*="right-bow"] image');
    const lr = l ? l.getBoundingClientRect() : null;
    const rr = r ? r.getBoundingClientRect() : null;
    return { leftX: lr?.x, leftY: lr?.y, rightX: rr?.x, rightY: rr?.y };
  });

  console.log('Bows at 1.5s:', b1);
  console.log('Bows at 3.5s:', b2);
  const bowsStationary = b1.leftX === b2.leftX && b1.leftY === b2.leftY && b1.rightX === b2.rightX && b1.rightY === b2.rightY;
  console.log('Bows 100% STATIONARY and FIXED:', bowsStationary);

  // 2. Verify center drape moves with subtle breeze
  const f1 = await page.evaluate(() => {
    const drape = document.querySelector('.anim-center-drape');
    return drape ? drape.getBoundingClientRect() : null;
  });
  await new Promise(r => setTimeout(r, 1500));
  const f2 = await page.evaluate(() => {
    const drape = document.querySelector('.anim-center-drape');
    return drape ? drape.getBoundingClientRect() : null;
  });
  const drapeMoving = Math.abs(f1.y - f2.y) > 0.05 || f1.y !== f2.y;
  console.log('Center Drape animated with subtle breeze:', drapeMoving, 'y1:', f1.y, 'y2:', f2.y);

  // 3. Verify reduced motion
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await new Promise(r => setTimeout(r, 500));
  const reducedMotionState = await page.evaluate(() => {
    const drape = document.querySelector('.anim-center-drape');
    return drape ? window.getComputedStyle(drape).animationName : null;
  });
  console.log('prefers-reduced-motion animation:', reducedMotionState);

  await browser.close();
})();
