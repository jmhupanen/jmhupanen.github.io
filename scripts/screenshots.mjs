import { mkdir, readdir } from 'node:fs/promises';
import sharp from 'sharp';
import widths from '../app/data/screenshot-widths.json' with { type: 'json' };

await mkdir('public/screenshots', { recursive: true });

for (const file of await readdir('public')) {
  if (!file.endsWith('-screenshot.webp')) continue;
  for (const width of widths) {
    await sharp(`public/${file}`)
      .resize({ width })
      .webp({ quality: 85, effort: 5 })
      .toFile(`public/screenshots/${width}-${file}`);
  }
}
