/**
 * Génère les dictionnaires UI + contenus pour ES/PT/IT/HT.
 * Usage : npx tsx scripts/generate-i18n-languages.ts
 *
 * Les fichiers générés sont à relire avant publication.
 */
import { writeFileSync } from 'node:fs';
import { translations } from '../src/i18n/translations';
import { homeTexts } from '../src/i18n/texts/home';
import { placesTexts } from '../src/i18n/texts/places';
import { travelTexts } from '../src/i18n/texts/travel';
import { adminTexts } from '../src/i18n/texts/admin';
import { miscTexts } from '../src/i18n/texts/misc';
import { contentTexts } from '../src/i18n/texts/content';

type Target = 'es' | 'pt' | 'it' | 'ht';

const ALL_TARGETS: { code: Target; label: string; uiName: string; textsName: string }[] = [
  { code: 'es', label: 'espagnol', uiName: 'uiEs', textsName: 'textsEs' },
  { code: 'pt', label: 'portugais', uiName: 'uiPt', textsName: 'textsPt' },
  { code: 'it', label: 'italien', uiName: 'uiIt', textsName: 'textsIt' },
  { code: 'ht', label: 'créole haïtien', uiName: 'uiHt', textsName: 'textsHt' },
];

const only = process.env.TRANSLATE_ONLY?.split(',').map((code) => code.trim() as Target);
const TARGETS = only ? ALL_TARGETS.filter(({ code }) => only.includes(code)) : ALL_TARGETS;

const uiFrench: Record<string, string> = translations.fr;
const textsFrench: Record<string, string> = {
  ...homeTexts,
  ...placesTexts,
  ...travelTexts,
  ...adminTexts,
  ...miscTexts,
  ...contentTexts,
};

const SEP = ' §§§ ';
const MARKER = ' <PARA> ';
const REQUEST_DELAY_MS = Number(process.env.TRANSLATE_DELAY_MS ?? 240);
let lastRequestAt = 0;

/** Évite les erreurs 429 du service de traduction. */
const throttle = async (): Promise<void> => {
  const wait = REQUEST_DELAY_MS - (Date.now() - lastRequestAt);
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
  lastRequestAt = Date.now();
};

/** Corrige quelques noms propres que le service de traduction altère. */
const postProcess = (value: string, source: string): string => {
  let result = value;
  if (/Cap Bénin/.test(source)) {
    result = result.replace(/\bCap(?:e)?\s+B[ée]n[ií]n\b/g, 'Cap Bénin');
  }
  if (/Bénin Tours/.test(source)) {
    result = result.replace(/\bBenin\s+Tours\b/g, 'Bénin Tours');
  }
  return result;
};

const tryTranslateBatch = async (
  texts: string[],
  target: Target
): Promise<string[] | null> => {
  const query = texts.map((text) => text.replace(/\n+/g, MARKER)).join(SEP);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=${target}&dt=t&q=${encodeURIComponent(query)}`;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      await throttle();
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as Array<Array<[string, string]>>;
      const translated = (data[0] || []).map((segment) => segment[0]).join('');
      const parts = translated
        .split(SEP)
        .map((part) => part.replace(/<PARA>/g, '\n\n').replace(/\s+$/, '').trim());
      if (parts.length !== texts.length) {
        throw new Error(`Segments ${parts.length} != ${texts.length}`);
      }
      return parts.map((part, index) => postProcess(part, texts[index]));
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
  return null;
};

/** Google coupe parfois les lots créoles : on réessaie en deux moitiés. */
const translateBatch = async (texts: string[], target: Target): Promise<string[]> => {
  const translated = await tryTranslateBatch(texts, target);
  if (translated) return translated;
  if (texts.length === 1) return texts;
  const middle = Math.ceil(texts.length / 2);
  return [
    ...(await translateBatch(texts.slice(0, middle), target)),
    ...(await translateBatch(texts.slice(middle), target)),
  ];
};

const makeBatches = (values: string[]): string[][] => {
  const batches: string[][] = [];
  let current: string[] = [];
  let size = 0;
  for (const text of values) {
    const cost = text.length + SEP.length;
    if (current.length && size + cost > 1600) {
      batches.push(current);
      current = [];
      size = 0;
    }
    current.push(text);
    size += cost;
  }
  if (current.length) batches.push(current);
  return batches;
};

const translateList = async (
  values: string[],
  target: Target,
  label: string
): Promise<string[]> => {
  const batches = makeBatches(values);
  const result: string[] = new Array(values.length);
  let offset = 0;
  for (let index = 0; index < batches.length; index += 1) {
    const translated = await translateBatch(batches[index], target);
    translated.forEach((value, i) => {
      result[offset + i] = value;
    });
    offset += batches[index].length;
    if (index % 50 === 0) {
      console.log(`  ${target} ${label} : lot ${index + 1}/${batches.length}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
  return result;
};

const lines = (dictionary: Record<string, string>): string =>
  Object.entries(dictionary)
    .sort(([a], [b]) => a.localeCompare(b, 'fr'))
    .map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)},`)
    .join('\n');

const uiKeys = Object.keys(uiFrench);
const uiValues = uiKeys.map((key) => uiFrench[key]);
const textKeys = Object.keys(textsFrench).sort((a, b) => a.localeCompare(b, 'fr'));
const textValues = textKeys.map((key) => textsFrench[key]);

console.log(`Traduction de ${uiKeys.length} clés UI et ${textKeys.length} textes.`);

for (const { code, label, uiName, textsName } of TARGETS) {
  console.log(`Début ${label} (${code})`);
  const translatedUi = await translateList(uiValues, code, 'UI');
  const translatedTexts = await translateList(textValues, code, 'contenus');

  const ui = Object.fromEntries(uiKeys.map((key, index) => [key, translatedUi[index]]));
  const texts = Object.fromEntries(textKeys.map((key, index) => [key, translatedTexts[index]]));

  const output = `/**
 * Dictionnaire ${label} généré automatiquement.
 * Clé = clé UI ou texte français exact. Généré par scripts/generate-i18n-languages.ts — à relire avant publication.
 */
export const ${uiName}: Record<string, string> = {
${lines(ui)}
};

export const ${textsName}: Record<string, string> = {
${lines(texts)}
};
`;

  writeFileSync(`src/i18n/texts/lang.${code}.ts`, output, 'utf8');
  console.log(`Terminé ${label} -> src/i18n/texts/lang.${code}.ts`);
}

console.log('Dictionnaires générés.');
