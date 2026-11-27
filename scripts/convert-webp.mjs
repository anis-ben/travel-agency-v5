import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = 'public/images/destinations';
const destinations = [
  'vestrahorn',
  'saint-antonien',
  'isla-holbox',
  'merzouga',
  'machu-picchu',
  'nagano'
];

async function run() {
  for (const name of destinations) {
    const srcHero = path.join(dir, `${name}.jpg`);
    const outHero = path.join(dir, `${name}.webp`);
    const outThumb = path.join(dir, `${name}-thumb.webp`);

    if (fs.existsSync(srcHero)) {
      let heroQuality = 74;
      let width = 1600;
      if (name === 'vestrahorn') {
        heroQuality = 24;
        width = 1440;
      } else if (name === 'nagano') {
        heroQuality = 55;
      } else if (name === 'merzouga') {
        heroQuality = 70;
      }

      await sharp(srcHero)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: heroQuality, effort: 6 })
        .toFile(outHero);

      const heroStat = fs.statSync(outHero);
      console.log(`Hero ${name}.webp: ${(heroStat.size / 1024).toFixed(1)} KB`);

      let thumbQuality = 70;
      if (name === 'vestrahorn') thumbQuality = 45;
      else if (name === 'nagano') thumbQuality = 50;

      await sharp(srcHero)
        .resize({ width: 480, height: 600, fit: 'cover' })
        .webp({ quality: thumbQuality, effort: 6 })
        .toFile(outThumb);

      const thumbStat = fs.statSync(outThumb);
      console.log(`Thumb ${name}-thumb.webp: ${(thumbStat.size / 1024).toFixed(1)} KB`);
    }
  }
}

run().catch(console.error);
