// Resizes the originals in images/ into the variants the site serves from src/assets/images/.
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

for (const { file, format, quality, widths } of VARIANTS) {
  const name = file.replace(/\.\w+$/, '');
  for (const width of widths) {
    const output = `src/assets/images/${name}-${width}.${format}`;
    await sharp(`images/${file}`)
      .resize({ width, withoutEnlargement: true })
      .toFormat(format, { quality })
      .toFile(output);
    console.log(`${output}  ${((await stat(output)).size / 1000).toFixed(1)} kB`);
  }
}
