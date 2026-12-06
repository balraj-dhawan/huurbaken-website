import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import { copyFile, writeFile } from 'node:fs/promises';

const source = new URL('../brand/logo-mark.svg', import.meta.url);
const target = (file) => new URL(`../public/${file}`, import.meta.url);
const png = (size) =>
  sharp(source.pathname).resize(size, size).png().toBuffer();

for (const [file, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await writeFile(target(file), await png(size));
}
await writeFile(
  target('favicon.ico'),
  await pngToIco(await Promise.all([16, 32, 48].map(png))),
);
for (const file of [
  'favicon.ico',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'site.webmanifest',
]) {
  await copyFile(target(file), new URL(`../brand/${file}`, import.meta.url));
}
