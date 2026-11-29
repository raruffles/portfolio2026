const fs = require('fs');
const path = require('path');

const config = [
  {
    key: 'jr-marcenaria',
    name: 'JR Marcenaria',
    shortName: 'JR Marcenaria',
    fnPrefix: 'JR',
    sourceLogo: 'C:/Users/rapha/.gemini/antigravity/brain/8a040c58-9084-4581-8645-abf2f21566b0/.user_uploaded/media_1793910223135_a84c70a8.png',
    destDirs: ['previas/jr-marcenaria', 'clones/marcearia/jr-marcenaria'],
    navLogoHtml: '<img src="assets/logo.png" alt="JR Marcenaria" style="height:36px; width:auto; max-width:130px; object-fit:contain; display:block;" />',
    drawerLogoHtml: '<div style="background:#ffffff; padding:4px 10px; border-radius:6px; display:inline-flex; align-items:center;"><img src="assets/logo.png" alt="JR Marcenaria" style="height:30px; width:auto; object-fit:contain; display:block;" /></div>',
    enBio: 'JR Marcenaria was founded in 2018 with absolute focus on delivering bespoke cabinetry solutions that optimize spaces and enhance flow, always respecting each client lifestyle. With over 7 years of history in São José dos Campos and Vale do Paraíba, we combine technical precision, premium finishes, and close client support from conception to installation.',
    enSummary: 'JR Marcenaria is our trusted partner for high-end bespoke cabinetry in São José dos Campos. The personal dedication of the team, punctual delivery, and flawless finishing ensure every project is an exquisite reality.',
    enAuthor: 'JR Bespoke Joinery',
    enH2: 'Start your bespoke cabinetry project with JR Marcenaria'
  },
  {
    key: 'tef-design',
    name: 'TEF Design',
    shortName: 'TEF Design',
    fnPrefix: 'TEF',
    sourceLogo: 'C:/Users/rapha/.gemini/antigravity/brain/8a040c58-9084-4581-8645-abf2f21566b0/.user_uploaded/media_1793910369038_dd203940.png',
    destDirs: ['previas/tef-design', 'clones/marcearia/tef-design'],
    navLogoHtml: '<div style="display:flex; align-items:center; gap:8px;"><img src="assets/logo.png" alt="TEF Design" style="height:36px; width:36px; border-radius:50%; object-fit:contain; display:block; flex-shrink:0;" /><span style="font-family:\'Cormorant Garamond\', Georgia, serif; font-size:18px; font-weight:700; letter-spacing:0.08em; color:#1f1a17; text-transform:uppercase; white-space:nowrap;">TEF DESIGN</span></div>',
    drawerLogoHtml: '<div style="display:flex; align-items:center; gap:8px;"><img src="assets/logo.png" alt="TEF Design" style="height:34px; width:34px; border-radius:50%; object-fit:contain; display:block; flex-shrink:0;" /><span style="font-family:\'Cormorant Garamond\', Georgia, serif; font-size:18px; font-weight:700; letter-spacing:0.08em; color:#ffffff; text-transform:uppercase; white-space:nowrap;">TEF DESIGN</span></div>',
    enBio: 'TEF Design - Marcenaria e Móveis Sob Medida crafts bespoke cabinetry in Jacareí and the wider São Paulo region. With a 4.8-star Google rating across dozens of satisfied clients, we turn interior architectural concepts into durable, elegant joinery tailored to your lifestyle.',
    enSummary: 'TEF Design is our reference for custom-made furniture in Jacareí. Their dedication to millimeter accuracy, durable materials, and refined aesthetics brings comfort and sophistication to every home.',
    enAuthor: 'TEF Design Cabinetry',
    enH2: 'Start your bespoke cabinetry project with TEF Design'
  },
  {
    key: 'marcenaria-jose-carlos',
    name: 'Marcenaria José Carlos',
    shortName: 'Marcenaria José Carlos',
    fnPrefix: 'JC',
    sourceLogo: 'C:/Users/rapha/.gemini/antigravity/brain/8a040c58-9084-4581-8645-abf2f21566b0/.user_uploaded/media_1793910444856_90e83f2e.png',
    destDirs: ['previas/marcenaria-jose-carlos', 'clones/marcearia/marcenaria-jose-carlos'],
    navLogoHtml: '<img src="assets/logo.png" alt="Marcenaria José Carlos" style="height:38px; width:auto; max-width:140px; object-fit:contain; display:block;" />',
    drawerLogoHtml: '<div style="background:#ffffff; padding:4px 10px; border-radius:6px; display:inline-flex; align-items:center;"><img src="assets/logo.png" alt="Marcenaria José Carlos" style="height:32px; width:auto; object-fit:contain; display:block;" /></div>',
    enBio: 'Marcenaria José Carlos is a benchmark for custom artisanal woodwork in Jacareí, holding a flawless 5.0-star rating on Google. We deliver bespoke residential and corporate cabinetry with timeless craftsmanship, durable materials, and tailored ergonomics.',
    enSummary: 'Marcenaria José Carlos is renowned for artisanal perfection and exceptional client care. Each bespoke furniture piece is crafted with utmost precision and attention to the smallest details.',
    enAuthor: 'Marcenaria José Carlos Joinery',
    enH2: 'Start your bespoke cabinetry project with Marcenaria José Carlos'
  },
  {
    key: 'marcenaria-varela',
    name: 'Marcenaria Varela',
    shortName: 'Marcenaria Varela',
    fnPrefix: 'Varela',
    sourceLogo: 'C:/Users/rapha/.gemini/antigravity/brain/8a040c58-9084-4581-8645-abf2f21566b0/.user_uploaded/media_1793910495716_4d14b016.png',
    destDirs: ['previas/marcenaria-varela', 'clones/marcearia/marcenaria-varela'],
    navLogoHtml: '<img src="assets/logo.png" alt="Marcenaria Varela" style="height:38px; width:auto; max-width:140px; object-fit:contain; display:block;" />',
    drawerLogoHtml: '<div style="background:#ffffff; padding:4px 10px; border-radius:6px; display:inline-flex; align-items:center;"><img src="assets/logo.png" alt="Marcenaria Varela" style="height:32px; width:auto; object-fit:contain; display:block;" /></div>',
    enBio: 'Marcenaria Varela (Móveis Varela) serves Jacareí, São José dos Campos, and the entire Vale do Paraíba. With dedicated artisanal joinery, we specialize in maximizing space and providing premium finishes for kitchens, living rooms, bedrooms, and corporate offices.',
    enSummary: 'Marcenaria Varela delivers bespoke woodworking with high craftsmanship, reliability, and custom solutions that perfectly balance functional ergonomics and sophisticated design.',
    enAuthor: 'Marcenaria Varela Bespoke Furniture',
    enH2: 'Start your bespoke cabinetry project with Marcenaria Varela'
  }
];

// Execute copy and HTML enhancement
config.forEach(item => {
  console.log(`\n=== Processing ${item.name} ===`);
  
  // 1. Copy source logo to destinations
  const logoBuffer = fs.readFileSync(item.sourceLogo);
  item.destDirs.forEach(dir => {
    const assetsDir = path.join(dir, 'assets');
    if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
    
    // Save as logo.png
    const destLogo = path.join(assetsDir, 'logo.png');
    fs.writeFileSync(destLogo, logoBuffer);
    console.log(`  ✓ Saved logo: ${destLogo}`);
    
    // Remove unused vkr-logo.png if exists
    const vkrLogo = path.join(assetsDir, 'vkr-logo.png');
    if (fs.existsSync(vkrLogo)) {
      fs.unlinkSync(vkrLogo);
      console.log(`  ✓ Removed obsolete: ${vkrLogo}`);
    }
    
    // 2. Process index.html
    const indexPath = path.join(dir, 'index.html');
    if (fs.existsSync(indexPath)) {
      let html = fs.readFileSync(indexPath, 'utf8');
      
      // Inject CSS fix for .nav-logo and .navbar .nav-logo img to remove brightness(0) and allow natural dimensions
      const cssFix = `
/* --- CRITICAL LOGO FIX: Full Color Fidelity & Zero Clipping --- */
.nav-logo {
  width: auto !important;
  max-width: none !important;
  overflow: visible !important;
  display: flex !important;
  align-items: center !important;
}
.nav-logo-el {
  width: auto !important;
  display: flex !important;
  align-items: center !important;
}
.navbar .nav-logo img,
.navbar [data-nav-logo] img {
  filter: none !important;
  display: block !important;
}
.sellu-mobile-drawer .sellu-drawer-logo img {
  filter: none !important;
}
`;
      // Check if our critical logo fix is already in <style id="vkr-user-fixes-perfection"> or add it
      if (!html.includes('CRITICAL LOGO FIX: Full Color Fidelity')) {
        html = html.replace('</style></div></div><nav', `${cssFix}\n</style></div></div><nav`);
      }
      
      // Replace navbar brand logo container:
      // Search for <div data-nav-logo="" ...>...</div>
      html = html.replace(/<div data-nav-logo=""[^>]*>[\s\S]*?<\/div><\/div><\/a>/, `<div data-nav-logo="">${item.navLogoHtml}</div></div></a>`);
      
      // Replace drawer logo container:
      html = html.replace(/<div class="sellu-drawer-logo">[\s\S]*?<\/div>/, `<div class="sellu-drawer-logo">${item.drawerLogoHtml}</div>`);
      
      // Update drawer functions
      const fnOpen = `open${item.fnPrefix}Drawer`;
      const fnClose = `close${item.fnPrefix}Drawer`;
      const fnToggle = `toggle${item.fnPrefix}Drawer`;
      
      // Replace drawer toggle calls
      html = html.replace(/openVKRDrawer/g, fnOpen);
      html = html.replace(/closeVKRDrawer/g, fnClose);
      html = html.replace(/toggleVKRDrawer/g, fnToggle);
      
      // Also ensure standard drawer IDs and functions match
      html = html.replace(new RegExp(`window\\.open${item.fnPrefix}Drawer`, 'g'), `window.${fnOpen}`);
      html = html.replace(new RegExp(`window\\.close${item.fnPrefix}Drawer`, 'g'), `window.${fnClose}`);
      html = html.replace(new RegExp(`window\\.toggle${item.fnPrefix}Drawer`, 'g'), `window.${fnToggle}`);
      
      // Replace lingering VKR in English block
      html = html.replace(/studioAuthor:\s*'VKR Bespoke Cabinetry'/g, `studioAuthor: '${item.enAuthor}'`);
      html = html.replace(/VKR Móveis was founded in 2011[^']+'/g, `${item.enBio}'`);
      html = html.replace(/VKR Móveis Planejados is our trusted partner[^']+'/g, `${item.enSummary}'`);
      html = html.replace(/Start your bespoke cabinetry project with VKR/g, item.enH2);
      html = html.replace(/VKR Móveis Planejados/g, item.name);
      html = html.replace(/VKR Bespoke Cabinetry/g, item.enAuthor);
      html = html.replace(/About VKR/g, `About ${item.shortName}`);
      html = html.replace(/Sobre a VKR/g, `Sobre a ${item.shortName}`);
      
      fs.writeFileSync(indexPath, html, 'utf8');
      console.log(`  ✓ Updated ${indexPath}`);
    }
  });
});

console.log('\nAll 4 marcenarias successfully updated!');
