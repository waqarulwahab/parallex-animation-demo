/**
 * Placeholder Image Generator
 * 
 * This script generates colorful placeholder images for the parallax layers.
 * Replace these with your actual images by placing JPG/PNG files in public/assets/
 */

const fs = require('fs');
const path = require('path');

// SVG templates for each layer with different colors and patterns
const generateSVG = (layerNum, width = 1920, height = 1080) => {
  const configs = [
    {
      // Layer 1: Deep blue gradient (background sky)
      gradient: '#1a1a2e, #16213e, #0f3460',
      pattern: `<rect width="${width}" height="${height}" fill="url(#grad1)"/>
                <circle cx="200" cy="200" r="100" fill="rgba(255,255,255,0.1)"/>
                <circle cx="1700" cy="300" r="80" fill="rgba(255,255,255,0.08)"/>`,
    },
    {
      // Layer 2: Light clouds pattern
      gradient: 'rgba(100,150,200,0.3), rgba(150,180,220,0.2)',
      pattern: `<rect width="${width}" height="${height}" fill="url(#grad2)"/>
                <ellipse cx="400" cy="200" rx="250" ry="100" fill="rgba(255,255,255,0.4)"/>
                <ellipse cx="900" cy="250" rx="300" ry="120" fill="rgba(255,255,255,0.35)"/>
                <ellipse cx="1400" cy="180" rx="280" ry="110" fill="rgba(255,255,255,0.4)"/>`,
    },
    {
      // Layer 3: Purple/pink mountains
      gradient: '#2d1b4e, #4a2c6f, #6b4694',
      pattern: `<rect width="${width}" height="${height}" fill="url(#grad3)"/>
                <polygon points="0,${height} 400,400 800,${height}" fill="rgba(0,0,0,0.3)"/>
                <polygon points="600,${height} 1000,300 1400,${height}" fill="rgba(0,0,0,0.4)"/>
                <polygon points="1200,${height} 1600,500 ${width},${height}" fill="rgba(0,0,0,0.35)"/>`,
    },
    {
      // Layer 4: Warm orange/red accent
      gradient: 'rgba(255,100,50,0.2), rgba(255,150,100,0.15)',
      pattern: `<rect width="${width}" height="${height}" fill="url(#grad4)"/>
                <path d="M0,800 Q480,600 960,800 T1920,800 L1920,1080 L0,1080 Z" fill="rgba(255,100,50,0.3)"/>`,
    },
    {
      // Layer 5: Dark green foreground
      gradient: '#0a4d4e, #1a6d6e, #2a8d8e',
      pattern: `<rect width="${width}" height="${height}" fill="url(#grad5)"/>
                <rect x="0" y="900" width="300" height="180" fill="rgba(0,0,0,0.6)"/>
                <rect x="400" y="850" width="200" height="230" fill="rgba(0,0,0,0.7)"/>
                <rect x="1500" y="880" width="420" height="200" fill="rgba(0,0,0,0.65)"/>`,
    },
  ];

  const config = configs[layerNum - 1];
  const colors = config.gradient.split(',').map(c => c.trim());

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad${layerNum}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:${colors[0]};stop-opacity:1" />
      <stop offset="50%" style="stop-color:${colors[1] || colors[0]};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors[2] || colors[1] || colors[0]};stop-opacity:1" />
    </linearGradient>
  </defs>
  ${config.pattern}
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="48" fill="rgba(255,255,255,0.3)" text-anchor="middle" dominant-baseline="middle">
    Layer ${layerNum} Placeholder
  </text>
  <text x="50%" y="55%" font-family="Arial, sans-serif" font-size="24" fill="rgba(255,255,255,0.2)" text-anchor="middle" dominant-baseline="middle">
    Replace with your image: /assets/layer${layerNum}.jpg
  </text>
</svg>`;
};

// Create assets directory
const assetsDir = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Generate 5 placeholder SVG files
for (let i = 1; i <= 5; i++) {
  const svg = generateSVG(i);
  const filename = path.join(assetsDir, `layer${i}.svg`);
  fs.writeFileSync(filename, svg);
  console.log(`✅ Generated ${filename}`);
}

console.log('\n🎨 Placeholder images created successfully!');
console.log('📝 Note: These are SVG placeholders. Replace them with actual JPG/PNG files for production.');
console.log('   Recommended size: 1920x1080 or larger\n');
