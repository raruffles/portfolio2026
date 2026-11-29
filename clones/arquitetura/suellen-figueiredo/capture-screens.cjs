const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function capture() {
  const browser = await chromium.launch({ headless: true });
  
  // 1. Desktop Viewport (1440 x 900)
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2
  });
  const page = await desktopContext.newPage();
  
  console.log('Navigating to http://127.0.0.1:3000/clones/suellen-figueiredo/index.html on Desktop...');
  await page.goto('http://127.0.0.1:3000/clones/suellen-figueiredo/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500); // Wait for preloader & GSAP
  
  const destDir = path.join(__dirname, 'screenshots');
  const brainDir = 'C:\\Users\\rapha\\.gemini\\antigravity\\brain\\67cd134c-28ea-4a20-8a7c-426aa290d191\\screenshots';
  
  const save = async (name) => {
    const file1 = path.join(destDir, name);
    const file2 = path.join(brainDir, name);
    await page.screenshot({ path: file1 });
    fs.copyFileSync(file1, file2);
    console.log('Captured:', name);
  };

  // 1. Hero
  await save('suellen-desktop-01-hero.png');

  // 2. Scroll to Ateliê / Studio
  await page.evaluate(() => {
    const el = document.querySelector('#sobre') || document.querySelector('.section-brown');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await save('suellen-desktop-02-sobre.png');

  // 3. Scroll to Equipe
  await page.evaluate(() => {
    const el = document.querySelector('#equipe');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await save('suellen-desktop-03-equipe.png');

  // 4. Scroll to Projetos
  await page.evaluate(() => {
    const el = document.querySelector('#projetos');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await save('suellen-desktop-04-projetos.png');

  // 5. Scroll to Metodologia
  await page.evaluate(() => {
    const el = document.querySelector('#metodologia');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await save('suellen-desktop-05-metodologia.png');

  // 6. Scroll to Mídia & Imprensa
  await page.evaluate(() => {
    const el = document.querySelector('#midia');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await save('suellen-desktop-06-midia.png');

  // 7. Scroll to Footer / Contato
  await page.evaluate(() => {
    const el = document.querySelector('#contato');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(800);
  await save('suellen-desktop-07-footer.png');

  await desktopContext.close();

  // 2. Mobile Viewport (iPhone 14 / 390 x 844)
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true
  });
  const mobPage = await mobileContext.newPage();
  console.log('Navigating to http://127.0.0.1:3000/clones/suellen-figueiredo/index.html on Mobile...');
  await mobPage.goto('http://127.0.0.1:3000/clones/suellen-figueiredo/index.html', { waitUntil: 'networkidle' });
  await mobPage.waitForTimeout(2500);

  const saveMob = async (name) => {
    const file1 = path.join(destDir, name);
    const file2 = path.join(brainDir, name);
    await mobPage.screenshot({ path: file1 });
    fs.copyFileSync(file1, file2);
    console.log('Captured Mobile:', name);
  };

  // Mobile Hero
  await saveMob('suellen-mobile-01-hero.png');

  // Mobile Equipe
  await mobPage.evaluate(() => {
    const el = document.querySelector('#equipe');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await mobPage.waitForTimeout(800);
  await saveMob('suellen-mobile-02-equipe.png');

  // Mobile Projetos
  await mobPage.evaluate(() => {
    const el = document.querySelector('#projetos');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await mobPage.waitForTimeout(800);
  await saveMob('suellen-mobile-03-projetos.png');

  // Mobile Footer
  await mobPage.evaluate(() => {
    const el = document.querySelector('#contato');
    if (el) el.scrollIntoView({ behavior: 'instant' });
  });
  await mobPage.waitForTimeout(800);
  await saveMob('suellen-mobile-04-footer.png');

  await mobileContext.close();
  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch(err => {
  console.error('Error during capture:', err);
  process.exit(1);
});
