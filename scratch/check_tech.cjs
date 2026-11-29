const https = require('https');
const fs = require('fs');

async function checkSite() {
  https.get('https://madureiranr10.com.br/', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  }, (res) => {
    console.log('Status code:', res.statusCode);
    console.log('Headers:', res.headers);
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Total bytes:', data.length);
      fs.writeFileSync('scratch/original_madureira_raw.html', data);
      
      // Check indicators
      console.log('wp-content present?', data.includes('wp-content'));
      console.log('elementor present?', data.includes('elementor'));
      console.log('nextjs present?', data.includes('__NEXT_DATA__') || data.includes('_next'));
      console.log('wix present?', data.includes('wix.com'));
      console.log('webflow present?', data.includes('webflow'));
      console.log('shopify present?', data.includes('shopify'));
      console.log('cpanel/apache/nginx in headers:', res.headers.server);
      
      const generatorMatch = data.match(/<meta[^>]*name=["']generator["'][^>]*content=["']([^"']+)["']/i);
      console.log('Generator:', generatorMatch ? generatorMatch[1] : 'None');
      
      // Extract first 5 script sources
      const scripts = [...data.matchAll(/<script[^>]*src=["']([^"']+)["']/gi)].map(m => m[1]);
      console.log('First 5 scripts:', scripts.slice(0, 5));
      
      // Extract first 5 link stylesheets
      const links = [...data.matchAll(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["']/gi)].map(m => m[1]);
      console.log('First 5 stylesheets:', links.slice(0, 5));
    });
  }).on('error', (e) => {
    console.error('Error fetching site:', e.message);
  });
}

checkSite();
