// Script to convert SVG icons to PNG
const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('canvas');

async function convertSvgToPng(svgPath, pngPath, width, height) {
  try {
    // Read SVG file
    const svg = fs.readFileSync(svgPath, 'utf8');
    
    // Create a data URL from the SVG
    const svgDataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
    
    // Create canvas
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');
    
    // Load SVG into an image
    const img = await loadImage(svgDataUrl);
    
    // Draw image to canvas
    ctx.drawImage(img, 0, 0, width, height);
    
    // Write canvas to PNG file
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(pngPath, buffer);
    
    console.log(`Generated: ${pngPath}`);
  } catch (error) {
    console.error(`Error converting ${svgPath} to PNG:`, error);
  }
}

async function main() {
  const sizes = [16, 48, 128];
  const publicDir = path.join(__dirname, '..', 'public');
  
  for (const size of sizes) {
    const svgPath = path.join(publicDir, `icon${size}.svg`);
    const pngPath = path.join(publicDir, `icon${size}.png`);
    
    await convertSvgToPng(svgPath, pngPath, size, size);
  }
}

main();
