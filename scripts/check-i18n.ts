/** Vérifie que tous les appels tx('...') ont une entrée dans un dictionnaire. */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { homeTexts } from '../src/i18n/texts/home';
import { placesTexts } from '../src/i18n/texts/places';
import { travelTexts } from '../src/i18n/texts/travel';
import { adminTexts } from '../src/i18n/texts/admin';
import { miscTexts } from '../src/i18n/texts/misc';
import { contentTexts } from '../src/i18n/texts/content';
import { textsEs } from '../src/i18n/texts/lang.es';
import { textsPt } from '../src/i18n/texts/lang.pt';
import { textsIt } from '../src/i18n/texts/lang.it';
import { textsHt } from '../src/i18n/texts/lang.ht';

const dictionary: Record<string, string> = {
  ...homeTexts,
  ...placesTexts,
  ...travelTexts,
  ...adminTexts,
  ...miscTexts,
  ...contentTexts,
};

const languageDictionaries: Record<string, Record<string, string>> = {
  es: textsEs,
  pt: textsPt,
  it: textsIt,
  ht: textsHt,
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

const missing = new Set<string>();
const used = new Set<string>();
const pattern = /\btx\(\s*(['"])((?:\\.|(?!\1)[^\\])*)\1\s*\)/g;

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  for (const match of source.matchAll(pattern)) {
    const quote = match[1];
    const raw = match[2];
    const key = quote === '"'
      ? JSON.parse(`"${raw}"`) as string
      : raw.replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    used.add(key);
    if (!(key in dictionary)) missing.add(`${file}: ${key}`);
  }
}

console.log(`${used.size} clés littérales utilisées, ${Object.keys(dictionary).length} entrées au total.`);
if (missing.size) {
  console.log(`${missing.size} clés manquantes :`);
  [...missing].slice(0, 60).forEach((entry) => console.log(` - ${entry}`));
  process.exitCode = 1;
} else {
  console.log('Toutes les clés littérales sont traduites.');
}

for (const [code, languageDictionary] of Object.entries(languageDictionaries)) {
  const missingForLanguage = [...used].filter((key) => !(key in languageDictionary));
  if (missingForLanguage.length) {
    console.log(`${code} : ${missingForLanguage.length} clés manquantes.`);
    missingForLanguage.slice(0, 20).forEach((key) => console.log(` - ${key}`));
    process.exitCode = 1;
  } else {
    console.log(`${code} : toutes les clés littérales sont traduites.`);
  }
}
