const fs = require('fs');
let content = fs.readFileSync('src/template/home/defaults.ts', 'utf8');

// Remove the import block (lines 3-13 roughly)
content = content.replace(/import .*? from '@\/assets\/.*?\.png'\r?\n/g, '');
content = content.replace(/import .*? from '@\/assets\/.*?\.jpg'\r?\n/g, '');

// Replace variable usages with string paths
content = content.replace(/image: heroImage2/g, "image: '/assets/home/hero-image-2.png'");
content = content.replace(/image: heroImage1/g, "image: '/assets/home/hero-image.png'");
content = content.replace(/image: ecoFallbackImage/g, "image: '/assets/home/eco-fallback.png'");
content = content.replace(/image: legacyFallbackImage/g, "image: '/assets/home/legacy-fallback.png'");
content = content.replace(/image: facilityFallback1/g, "image: '/assets/home/facilities-fallback1.png'");
content = content.replace(/image: facilityFallback2/g, "image: '/assets/home/facilities-fallback2.png'");
content = content.replace(/image: facilityFallback3/g, "image: '/assets/home/facilities-fallback3.png'");
content = content.replace(/image: wipro/g, "image: '/assets/logo/wipro.jpg'");
content = content.replace(/image: infosys/g, "image: '/assets/logo/infosys.jpg'");
content = content.replace(/image: tcs/g, "image: '/assets/logo/tcs.jpg'");
content = content.replace(/image: techMahindra/g, "image: '/assets/logo/tech-mahindra.jpg'");

fs.writeFileSync('src/template/home/defaults.ts', content);
console.log('Fixed src/template/home/defaults.ts');
