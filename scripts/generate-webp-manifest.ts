/**
 * Répertorie les images locales qui possèdent une variante WebP.
 *
 * `OptimizedImage` ne doit jamais demander un WebP inexistant : le navigateur
 * sélectionne la balise <source> et ne retombe pas sur le <img> si le fichier
 * manque, ce qui laisse un fond d'image vide (notamment dans les heroes).
 *
 * Usage : npx tsx scripts/generate-webp-manifest.ts
 * À relancer après avoir ajouté ou supprimé un fichier .webp dans public/images.
 */
import { readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const imagesDir = join(root, 'public', 'images');

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : entry.isFile() ? [full] : [];
  });

const webpPaths = walk(imagesDir)
  .filter((file) => file.toLowerCase().endsWith('.webp'))
  .map((file) => `/images/${relative(imagesDir, file).split(sep).join('/')}`)
  .sort();

const output = `/* Généré par scripts/generate-webp-manifest.ts — ne pas éditer à la main. */\n` +
  `export const WEBP_IMAGES: ReadonlySet<string> = new Set([\n` +
  webpPaths.map((path) => `  '${path}',`).join('\n') +
  `\n]);\n`;

writeFileSync(join(root, 'src', 'data', 'webpImages.ts'), output, 'utf8');
console.log(`${webpPaths.length} variantes WebP répertoriées dans src/data/webpImages.ts`);
