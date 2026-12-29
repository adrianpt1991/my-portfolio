// Resizes the originals in images/ into the variants the site serves from src/assets/images/, and the tab icons in public/.
// GitHub Pages cannot resize images, so the variants are committed. Run it with: npm run images
import { stat } from 'node:fs/promises';
import sharp from 'sharp';

// To add an image, put the original in images/ and add a line per format here.
const VARIANTS = [
  // The widths are also listed in hero.html and index.html
  { file: 'profile.webp', format: 'avif', quality: 60, widths: [480, 640, 768, 960, 1280, 1536] },
  // For browsers without AVIF
  { file: 'profile.webp', format: 'webp', quality: 75, widths: [960] },
];

// Tab and home screen icons: the face, cropped from the original, on a light background
const FACE = { left: 440, top: 60, width: 640, height: 640 };
const BACKGROUND = '#e5e9f2';
const ICONS = [
  { output: 'public/favicon.png', size: 96, round: true },
  // Phones round the corners themselves, and paint transparent areas black
  { output: 'public/apple-touch-icon.png', size: 180, round: false },
];

const report = async (output) => console.log(`${output}  ${((await stat(output)).size / 1000).toFixed(1)} kB`);

for (const { file, format, quality, widths } of VARIANTS) {
  const name = file.replace(/\.\w+$/, '');
  for (const width of widths) {
    const output = `src/assets/images/${name}-${width}.${format}`;
    await sharp(`images/${file}`)
      .resize({ width, withoutEnlargement: true })
      .toFormat(format, { quality })
      .toFile(output);
    await report(output);
  }
}

for (const { output, size, round } of ICONS) {
  const face = await sharp('images/profile.webp').extract(FACE).resize(size).flatten({ background: BACKGROUND }).toBuffer();
  const circle = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="50%" cy="50%" r="50%"/></svg>`);
  await sharp(face)
    .composite(round ? [{ input: circle, blend: 'dest-in' }] : [])
    .png({ compressionLevel: 9, palette: true })
    .toFile(output);
  await report(output);
}
