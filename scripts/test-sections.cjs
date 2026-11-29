const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto('http://127.0.0.1:3004/index.html', { waitUntil: 'networkidle' });
  
  // 1. Horiz section
  const horiz = await page.$('.section.is-sticky');
  if (horiz) {
    await horiz.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test_horiz_1280.png' });
  }

  // 2. Featured section / Ambientes Selecionados
  const featured = await page.$('.section-beidge');
  if (featured) {
    await featured.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test_featured_1280.png' });
  }

  // 3. Testimonials / Words
  const words = await page.$('.section_words');
  if (words) {
    await words.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test_words_1280.png' });
  }

  // 4. Mobile 390
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  if (featured) {
    await featured.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test_featured_390.png' });
  }
  if (words) {
    await words.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'test_words_390.png' });
  }

  await browser.close();
  console.log('Screenshots taken successfully!');
})();
