/** Repère les chaînes françaises visibles qui ne passent pas encore par tx(). */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { homeTexts } from '../src/i18n/texts/home';
import { placesTexts } from '../src/i18n/texts/places';
import { travelTexts } from '../src/i18n/texts/travel';
import { adminTexts } from '../src/i18n/texts/admin';
import { miscTexts } from '../src/i18n/texts/misc';
import { contentTexts } from '../src/i18n/texts/content';

const dictionary: Record<string, string> = {
  ...homeTexts, ...placesTexts, ...travelTexts, ...adminTexts, ...miscTexts, ...contentTexts,
};

const files: string[] = [];
const walk = (dir: string) => {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.tsx?$/.test(path) && !path.includes('i18n')) files.push(path);
  }
};
walk('src');

const frenchWords = /\b(le|la|les|des|une|est|pour|avec|vous|votre|dans|sur|aux|plus|très|lieu|lieux|jours|visite|découvrir|réserver|créer|enregistrer|retour|fermer|toutes|tous|aucun|selon|depuis|vers|du|de|et|en|un|je|nous|ce|cette|mon|mes|au|à|par|que|qui|où|comment|pourquoi|quand)/i;
const found = new Map<string, Set<string>>();
const literal = /(['"])((?:\\.|(?!\1)[^\\]){3,120})\1/g;

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  for (const match of source.matchAll(literal)) {
    const raw = match[2];
    let value: string;
    try {
      value = match[1] === '"' ? JSON.parse(`"${raw}"`) as string : raw.replace(/\\'/g, "'");
    } catch {
      continue;
    }
    if (!/[A-Za-zÀ-ÿ]/.test(value)) continue;
    if (!/\s/.test(value) && !/[À-ÿ]/.test(value)) continue;
    if (/^[\w./:@#-]+$/.test(value)) continue;
    if (/\b(flex|grid|absolute|relative|rounded|border|hover|focus|transition|space|gap|items|justify|overflow|shrink|cursor|text|bg|font|px|py|pt|pb|pl|pr|mt|mb|ml|mr|w|h|max|min|inset|top|left|right|bottom|sm|md|lg|opacity|shadow|group|pointer|z)\b|[-:][a-z]+-\[|-[\w[\]]+/i.test(value)) continue;
    if (!frenchWords.test(value) || value.split(/\s+/).length < 2) continue;
    if (value in dictionary) continue;
    if (!found.has(value)) found.set(value, new Set());
    found.get(value)!.add(file);
  }
}

console.log(`${found.size} chaînes françaises potentielles non traduites :`);
for (const [value, locations] of [...found].slice(0, 120)) {
  console.log(` - ${JSON.stringify(value)} [${[...locations].join(', ')}]`);
}
