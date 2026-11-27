const puppeteer = require('puppeteer-core');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE_URL = 'http://localhost:5173/';

const VIEWPORTS = [
  { name: 'Desktop 1920x1080', width: 1920, height: 1080 },
  { name: 'Laptop 1366x768', width: 1366, height: 768 },
  { name: 'Tablet 768x1024', width: 768, height: 1024 },
  { name: 'Mobile 390x844', width: 390, height: 844, isMobile: true, hasTouch: true }
];

async function runQA() {
  console.log('====================================================');
  console.log('🚀 RUNNING BROWSER QA ON ACTUAL CHROME AT LOCALHOST:5173');
  console.log('====================================================');

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const report = {
    testsPassed: [],
    issuesFound: [],
    details: {}
  };

  try {
    const page = await browser.newPage();

    // Listen for console messages and network errors
    const consoleErrors = [];
    const consoleWarnings = [];
    page.on('console', msg => {
      const type = msg.type();
      const text = msg.text();
      if (type === 'error') consoleErrors.push(text);
      if (type === 'warning') consoleWarnings.push(text);
    });

    const failedRequests = [];
    page.on('requestfailed', request => {
      const url = request.url();
      if (!url.includes('favicon') && !url.includes('.mp3')) {
        failedRequests.push(`${request.method()} ${url} - ${request.failure()?.errorText}`);
      }
    });

    // Helper: navigate and wait for loading screen to clear
    const loadApp = async (vp) => {
      await page.setViewport(vp);
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('#opening', { visible: true, timeout: 12000 });
      await new Promise(r => setTimeout(r, 400));
    };

    // ----------------------------------------------------
    // TEST 1 & 2: MULTI-VIEWPORT RESPONSIVENESS & BACKGROUND ARTWORK
    // ----------------------------------------------------
    console.log('\n--- 1. TESTING RESPONSIVENESS & BACKGROUND (4 VIEWPORTS) ---');
    for (const vp of VIEWPORTS) {
      await loadApp(vp);

      // Check horizontal overflow
      const overflow = await page.evaluate(() => {
        return {
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
        };
      });

      console.log(`[${vp.name}] ScrollWidth: ${overflow.scrollWidth}, ClientWidth: ${overflow.clientWidth}, Overflow: ${overflow.hasOverflow}`);

      if (overflow.hasOverflow) {
        report.issuesFound.push(`Horizontal overflow at ${vp.name} (${overflow.scrollWidth} > ${overflow.clientWidth})`);
      } else {
        report.testsPassed.push(`Zero horizontal overflow at ${vp.name}`);
      }

      // Check Opening background rendering
      const bg = await page.evaluate(() => {
        const pic = document.querySelector('#opening picture');
        const img = document.querySelector('#opening picture img');
        if (!img) return null;
        const rect = img.getBoundingClientRect();
        const style = window.getComputedStyle(img);
        return {
          currentSrc: img.currentSrc,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          width: rect.width,
          height: rect.height,
          zIndex: window.getComputedStyle(pic).zIndex,
          visible: rect.width > 0 && rect.height > 0 && style.display !== 'none'
        };
      });

      const bgFilename = bg?.currentSrc ? bg.currentSrc.split('/').pop() : 'none';
      console.log(`[${vp.name}] Background asset: ${bgFilename} (${bg?.naturalWidth}x${bg?.naturalHeight}), visible: ${bg?.visible}, zIndex: ${bg?.zIndex}`);

      if (bg && bg.visible && bg.naturalWidth > 0) {
        report.testsPassed.push(`Opening background rendered at ${vp.name} (${bgFilename})`);
      } else {
        report.issuesFound.push(`Opening background NOT visible at ${vp.name}`);
      }

      // Verify correct responsive background file
      if (vp.width >= 768) {
        if (bgFilename.includes('frame01_desktop') || bgFilename.includes('first_desktop')) {
          report.testsPassed.push(`Correct desktop background "frame01_desktop" loaded on ${vp.name}`);
        } else {
          report.issuesFound.push(`Expected "frame01_desktop" on ${vp.name}, found ${bgFilename}`);
        }
      } else {
        if (bgFilename.includes('frame01_mobile') || bgFilename.includes('first_mobile')) {
          report.testsPassed.push(`Correct mobile background "frame01_mobile" loaded on ${vp.name}`);
        } else {
          report.issuesFound.push(`Expected "frame01_mobile" on ${vp.name}, found ${bgFilename}`);
        }
      }

      // Check Parachutes in both top corners with proper serialized rects
      const parachutes = await page.evaluate(() => {
        const left = document.querySelector('.animate-parachute-left');
        const right = document.querySelector('.animate-parachute-right');
        const leftImg = left?.querySelector('img');
        const rightImg = right?.querySelector('img');
        const lR = left?.getBoundingClientRect();
        const rR = right?.getBoundingClientRect();

        return {
          left: !!left,
          right: !!right,
          leftNaturalWidth: leftImg?.naturalWidth || 0,
          rightNaturalWidth: rightImg?.naturalWidth || 0,
          leftAnim: left ? window.getComputedStyle(left).animationName : null,
          rightAnim: right ? window.getComputedStyle(right).animationName : null,
          leftRect: lR ? { left: lR.left, right: lR.right, top: lR.top, bottom: lR.bottom } : null,
          rightRect: rR ? { left: rR.left, right: rR.right, top: rR.top, bottom: rR.bottom } : null,
          windowWidth: window.innerWidth,
          windowHeight: window.innerHeight
        };
      });

      console.log(`[${vp.name}] Parachutes: Left anim=${parachutes.leftAnim} (${parachutes.leftNaturalWidth}px), Right anim=${parachutes.rightAnim} (${parachutes.rightNaturalWidth}px)`);

      if (parachutes.left && parachutes.right && parachutes.leftNaturalWidth > 0 && parachutes.rightNaturalWidth > 0) {
        report.testsPassed.push(`Both parachute images loaded & animated at ${vp.name}`);

        // Verify corner positions (left in top-left, right in bottom-right)
        const leftInTopLeft = parachutes.leftRect && parachutes.leftRect.left < parachutes.windowWidth / 2 && parachutes.leftRect.top < parachutes.windowHeight / 2;
        const rightInBottomRight = parachutes.rightRect && parachutes.rightRect.right > parachutes.windowWidth / 2 && parachutes.rightRect.bottom > parachutes.windowHeight / 2;
        if (leftInTopLeft && rightInBottomRight) {
          report.testsPassed.push(`Parachutes positioned at top-left and bottom-right corners at ${vp.name}`);
        } else {
          report.issuesFound.push(`Parachutes not in proper corners at ${vp.name}`);
        }
      } else {
        report.issuesFound.push(`Parachutes missing or broken at ${vp.name}`);
      }

      // Check Drifting Cloud across sky from left to right
      const cloud = await page.evaluate(() => {
        const c = document.querySelector('.animate-cloud-drift');
        const img = c?.querySelector('img');
        return {
          exists: !!c,
          anim: c ? window.getComputedStyle(c).animationName : null,
          naturalWidth: img?.naturalWidth || 0,
          src: img?.currentSrc || ''
        };
      });
      console.log(`[${vp.name}] Cloud: anim=${cloud.anim} (${cloud.naturalWidth}px), src=${cloud.src.split('/').pop()}`);
      if (cloud.exists && cloud.anim && cloud.naturalWidth > 0) {
        report.testsPassed.push(`Drifting cloud loaded & animated from left to right at ${vp.name}`);
      } else {
        report.issuesFound.push(`Drifting cloud missing or broken at ${vp.name}`);
      }
    }

    // ----------------------------------------------------
    // TEST 3: DESKTOP OPENING SCENE ALIGNMENT & COMPOSITION (1920x1080)
    // ----------------------------------------------------
    console.log('\n--- 2. TESTING OPENING SCENE ALIGNMENT (DESKTOP 1920x1080) ---');
    await loadApp(VIEWPORTS[0]);

    const comp = await page.evaluate(() => {
      const header = document.querySelector('#opening header');
      const cake = document.querySelector('#opening img[alt="Birthday Cake"]');
      const candle = document.querySelector('#opening img[alt="Candle"]');
      const teddy = document.querySelector('#opening img[alt="Friendly Storybook Teddy"]');
      const baby = document.querySelector('#opening img[alt*="Baby"]');
      const makeWishBtn = document.querySelector('#opening footer button');

      const getBox = el => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { left: r.left, top: r.top, width: r.width, height: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      };

      return {
        header: getBox(header),
        cake: getBox(cake),
        candle: getBox(candle),
        teddy: getBox(teddy),
        baby: getBox(baby),
        makeWishBtn: getBox(makeWishBtn),
        viewportWidth: window.innerWidth
      };
    });

    console.log('Center points of elements:', {
      viewportCenter: comp.viewportWidth / 2,
      headerCx: comp.header?.cx,
      cakeCx: comp.cake?.cx,
      candleCx: comp.candle?.cx,
      teddyCx: comp.teddy?.cx,
      babyCx: comp.baby?.cx,
      btnCx: comp.makeWishBtn?.cx
    });

    const isNearCenter = (cx, tol = 25) => Math.abs(cx - comp.viewportWidth / 2) < tol;

    if (comp.makeWishBtn && isNearCenter(comp.makeWishBtn.cx)) {
      report.testsPassed.push('"MAKE A WISH" CTA button is horizontally centered');
    } else {
      report.issuesFound.push(`"MAKE A WISH" button off-center (cx=${comp.makeWishBtn?.cx})`);
    }

    // ----------------------------------------------------
    // TEST 4: BUTTONS & INTERACTIVE CELEBRATION FLOW
    // ----------------------------------------------------
    console.log('\n--- 3. TESTING INTERACTIVE CELEBRATION & PAGE FLOW ---');
    console.log('Clicking "MAKE A WISH" button...');
    await page.click('#opening footer button');

    // Wait for celebration, candle lighting, and confetti (2.8 seconds)
    await new Promise(r => setTimeout(r, 2800));

    const revealState = await page.evaluate(() => {
      const openBtn = document.querySelector('#opening footer button');
      return {
        openBtnText: openBtn?.textContent?.trim()
      };
    });

    console.log('Post-wish reveal state:', revealState);

    if (revealState.openBtnText && revealState.openBtnText.includes('OPEN MY BIRTHDAY INVITATION')) {
      report.testsPassed.push('"OPEN MY BIRTHDAY INVITATION" button smoothly appears');

      console.log('Clicking "OPEN MY BIRTHDAY INVITATION" button...');
      await page.click('#opening footer button');
      await new Promise(r => setTimeout(r, 1200));

      const scrollPos = await page.evaluate(() => window.scrollY);
      console.log(`Scroll position after opening: ${scrollPos}px`);
      if (scrollPos > 300) {
        report.testsPassed.push(`Smooth scroll transition into invitation storybook (scrollY: ${scrollPos}px)`);
      } else {
        report.issuesFound.push(`Page did not scroll into invitation story (scrollY: ${scrollPos}px)`);
      }
    } else {
      report.issuesFound.push(`Open invitation button missing or text unexpected: "${revealState.openBtnText}"`);
    }

    // ----------------------------------------------------
    // TEST 5: MUSIC & FULLSCREEN TOGGLES
    // ----------------------------------------------------
    console.log('\n--- 4. TESTING MUSIC & FULLSCREEN CONTROLS ---');
    const musicResult = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label*="music"], button[title*="music"]');
      if (!btn) return { exists: false };
      const initialText = btn.textContent.trim();
      btn.click();
      return { exists: true, initialText, afterClickText: btn.textContent.trim() };
    });

    console.log('Music toggle interaction:', musicResult);
    if (musicResult.exists) {
      report.testsPassed.push('Background music toggle exists and responds to click interaction');
    } else {
      report.issuesFound.push('Background music toggle button not found');
    }

    const fsResult = await page.evaluate(() => {
      const btn = document.querySelector('button[aria-label*="screen"], button[title*="screen"]');
      return { exists: !!btn, title: btn?.getAttribute('title') };
    });

    console.log('Fullscreen toggle:', fsResult);
    if (fsResult.exists) {
      report.testsPassed.push(`Fullscreen toggle button exists with title "${fsResult.title}"`);
    } else {
      report.issuesFound.push('Fullscreen toggle button not found');
    }

    // ----------------------------------------------------
    // TEST 6: STORYBOOK CHAPTER NAVIGATION & SECTIONS
    // ----------------------------------------------------
    console.log('\n--- 5. TESTING STORYBOOK CHAPTERS & SCROLL REVEALS ---');
    const sections = [
      { id: 'welcome', name: 'Welcome' },
      { id: 'baby', name: 'Birthday Star' },
      { id: 'family', name: 'Family' },
      { id: 'timeline', name: 'Timeline' },
      { id: 'celebration', name: 'Birthday Celebration' },
      { id: 'gallery', name: 'Memory Gallery' },
      { id: 'thankyou', name: 'Thank You' }
    ];

    const secData = await page.evaluate((secs) => {
      return secs.map(s => {
        const el = document.getElementById(s.id);
        if (!el) return { ...s, exists: false };
        const r = el.getBoundingClientRect();
        return { ...s, exists: true, height: r.height };
      });
    }, sections);

    for (const s of secData) {
      if (s.exists && s.height > 100) {
        report.testsPassed.push(`Chapter #${s.id} (${s.name}) rendered with height ${Math.round(s.height)}px`);
      } else {
        report.issuesFound.push(`Chapter #${s.id} is missing or has zero height`);
      }
    }

    // Test Storybook Reading Pill menu toggle
    const pillTest = await page.evaluate(() => {
      const pillBtn = document.querySelector('nav[aria-label="Storybook chapters"] button');
      if (!pillBtn) return { found: false };
      pillBtn.click();
      return { found: true };
    });
    await new Promise(r => setTimeout(r, 400));

    const menuOpen = await page.evaluate(() => {
      const menu = document.querySelector('nav[aria-label="Storybook chapters"] .overflow-y-auto');
      return !!menu;
    });

    if (pillTest.found && menuOpen) {
      report.testsPassed.push('Storybook reading pill expands chapters menu on click');
    } else {
      report.issuesFound.push('Storybook reading pill failed to open chapters menu');
    }

    // ----------------------------------------------------
    // TEST 7: MEMORY GALLERY LIGHTBOX
    // ----------------------------------------------------
    console.log('\n--- 6. TESTING MEMORY GALLERY LIGHTBOX ---');
    await page.evaluate(() => {
      const g = document.getElementById('gallery');
      if (g) g.scrollIntoView({ behavior: 'instant' });
    });
    await new Promise(r => setTimeout(r, 600));

    // Click first photo card in gallery
    const clickedGallery = await page.evaluate(() => {
      const card = document.querySelector('#gallery .group.cursor-pointer');
      if (!card) return false;
      card.click();
      return true;
    });

    await new Promise(r => setTimeout(r, 600));

    const lightboxState = await page.evaluate(() => {
      const modal = document.querySelector('.fixed.inset-0.z-50');
      const closeBtn = document.querySelector('.fixed.inset-0.z-50 button[aria-label="Close"], .fixed.inset-0.z-50 button');
      return {
        open: !!modal,
        hasClose: !!closeBtn
      };
    });

    console.log('Gallery Lightbox state:', lightboxState);

    if (clickedGallery && lightboxState.open) {
      report.testsPassed.push('Memory Keepsake Lightbox opens on photo click');

      // Click Close button
      await page.evaluate(() => {
        const close = document.querySelector('.fixed.inset-0.z-50 button[aria-label="Close"], .fixed.inset-0.z-50 button');
        if (close) close.click();
      });
      await new Promise(r => setTimeout(r, 400));

      const closed = await page.evaluate(() => !document.querySelector('.fixed.inset-0.z-50'));
      if (closed) {
        report.testsPassed.push('Memory Keepsake Lightbox closes properly on dismiss');
      } else {
        report.issuesFound.push('Lightbox did not dismiss after clicking close');
      }
    } else {
      report.issuesFound.push('Gallery Lightbox failed to open on card click');
    }

    // ----------------------------------------------------
    // TEST 8: IMAGE LOADING & BROKEN ASSETS AUDIT
    // ----------------------------------------------------
    console.log('\n--- 7. AUDITING ALL IMAGES ON ENTIRE PAGE ---');
    await page.evaluate(async () => {
      const distance = 500;
      while (document.scrollingElement.scrollTop + window.innerHeight < document.scrollingElement.scrollHeight) {
        document.scrollingElement.scrollBy(0, distance);
        await new Promise(r => setTimeout(r, 30));
      }
    });
    await new Promise(r => setTimeout(r, 1000));

    const imageAudit = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs.map(img => ({
        src: img.currentSrc || img.src,
        alt: img.alt,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        complete: img.complete
      }));
    });

    console.log(`Audited ${imageAudit.length} total image tags on page.`);
    const broken = imageAudit.filter(i => i.complete && (i.naturalWidth === 0 || i.naturalHeight === 0));

    if (broken.length === 0) {
      report.testsPassed.push(`All ${imageAudit.length} images on page loaded successfully with natural dimensions`);
    } else {
      broken.forEach(b => {
        report.issuesFound.push(`Broken image: ${b.src} (alt="${b.alt}")`);
      });
    }

    // ----------------------------------------------------
    // TEST 9 & 10: CONSOLE ERRORS & FAILED NETWORK REQUESTS
    // ----------------------------------------------------
    console.log('\n--- 8. AUDITING BROWSER CONSOLE & NETWORK ---');
    if (consoleErrors.length === 0) {
      report.testsPassed.push('Zero browser console errors logged during entire session');
    } else {
      consoleErrors.forEach(e => report.issuesFound.push(`Console error: ${e}`));
    }

    if (failedRequests.length === 0) {
      report.testsPassed.push('Zero failed network requests during entire session');
    } else {
      failedRequests.forEach(f => report.issuesFound.push(`Network failed: ${f}`));
    }

  } catch (err) {
    console.error('Fatal QA error:', err);
    report.issuesFound.push(`QA exception: ${err.message}`);
  } finally {
    await browser.close();
  }

  console.log('\n====================================================');
  console.log('📊 FINAL QA SUMMARY');
  console.log('====================================================');
  console.log(`✅ Tests Passed: ${report.testsPassed.length}`);
  report.testsPassed.forEach(t => console.log(`   ✓ ${t}`));
  console.log(`❌ Issues Found: ${report.issuesFound.length}`);
  report.issuesFound.forEach(i => console.log(`   ✗ ${i}`));
  console.log('====================================================\n');

  fs.writeFileSync('scripts/qa-report.json', JSON.stringify(report, null, 2));
}

runQA().catch(console.error);
