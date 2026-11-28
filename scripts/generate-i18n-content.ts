/**
 * Génère src/i18n/texts/content.ts : traduction FR -> EN du contenu éditorial.
 * Usage : npx tsx scripts/generate-i18n-content.ts
 */
import { writeFileSync } from 'node:fs';
import { INITIAL_HIDDEN_SPOTS, CATEGORY_LABELS, SECRET_LEVEL_LABELS } from '../src/data/hiddenSpots';
import {
  SIGNATURE_EXPERIENCES,
  SIGNATURE_DESTINATIONS,
  CIRCUITS,
  EXCURSIONS,
  PRESS_MENTIONS,
  ENGAGEMENTS,
} from '../src/data/editorial';
import { AGENDA_EVENTS } from '../src/data/agendaEvents';
import { VIDEO_CLIPS, VIDEO_THEMES } from '../src/data/videos';
import { GALLERY_PHOTOS } from '../src/data/photoGallery';
import { FEATURED_DESTINATIONS } from '../src/data/destinations';
import { AGENCY_CONTACT } from '../src/data/contact';

const SKIP_KEYS = new Set([
  'id', 'imageUrl', 'galleryImages', 'src', 'poster', 'creditUrl', 'websiteUrl', 'url',
  'coordinates', 'lat', 'lng', 'icon', 'color', 'bg', 'badgeClass', 'theme', 'key',
  'category', 'secretLevel', 'crowdLevel', 'rating', 'reviewCount',
  'estimatedDurationMinutes', 'dayNumber', 'durationDays', 'featured', 'approved',
  'isUserSubmitted', 'phone', 'phoneHref', 'email', 'href', 'link',
]);

const TEXT_KEYS = new Set([
  'title', 'subtitle', 'description', 'secretAccessHint', 'bestTimeToVisit',
  'address', 'tags', 'name', 'label', 'signature', 'tagline', 'badge', 'route',
  'highlights', 'duration', 'outlet', 'date', 'dayRange', 'monthYear', 'time',
  'location', 'note', 'credit', 'city', 'text', 'quote', 'author', 'message',
]);

const seen = new Set<string>();
const french: string[] = [];

const add = (value: unknown) => {
  if (typeof value !== 'string') return;
  const text = value.trim();
  if (text.length < 2 || seen.has(text)) return;
  if (/^https?:\/\//.test(text) || text.startsWith('/') || /^[A-Za-z0-9_.+-]+@/.test(text)) return;
  if (/^[+\d][\d\s().-]*$/.test(text)) return;
  if (/^#[\da-fA-F]{3,8}$/.test(text)) return;
  seen.add(text);
  french.push(text);
};

const walk = (value: unknown, key = '') => {
  if (value == null) return;
  if (SKIP_KEYS.has(key)) return;
  if (Array.isArray(value)) {
    value.forEach((item) => walk(item, key));
    return;
  }
  if (typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([k, v]) => walk(v, k));
    return;
  }
  if (TEXT_KEYS.has(key)) add(value as string);
};

[
  INITIAL_HIDDEN_SPOTS,
  CATEGORY_LABELS,
  SECRET_LEVEL_LABELS,
  SIGNATURE_EXPERIENCES,
  SIGNATURE_DESTINATIONS,
  CIRCUITS,
  EXCURSIONS,
  PRESS_MENTIONS,
  ENGAGEMENTS,
  AGENDA_EVENTS,
  VIDEO_CLIPS,
  VIDEO_THEMES,
  GALLERY_PHOTOS,
  FEATURED_DESTINATIONS,
  AGENCY_CONTACT,
].forEach((source) => walk(source));

const SEP = ' §§§ ';
const MARKER = ' <PARA> ';

const translateBatch = async (texts: string[]): Promise<string[]> => {
  const query = texts.map((text) => text.replace(/\n+/g, MARKER)).join(SEP);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=en&dt=t&q=${encodeURIComponent(query)}`;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as Array<Array<[string, string]>>;
      const translated = (data[0] || []).map((segment) => segment[0]).join('');
      const parts = translated.split(SEP).map((part) =>
        part.replace(/<PARA>/g, '\n\n').replace(/\s+$/, '').trim()
      );
      if (parts.length !== texts.length) throw new Error(`Segments ${parts.length} != ${texts.length}`);
      return parts;
    } catch (error) {
      if (attempt === 3) throw error;
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  return texts;
};

const batches: string[][] = [];
let current: string[] = [];
let size = 0;
for (const text of french) {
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

const entries = new Map<string, string>();
for (let index = 0; index < batches.length; index += 1) {
  const results = await translateBatch(batches[index]);
  batches[index].forEach((source, i) => entries.set(source, results[i]));
  if (index % 10 === 0) console.log(`Traduit ${index + 1}/${batches.length} lots`);
  await new Promise((resolve) => setTimeout(resolve, 120));
}

const lines = [...entries.entries()]
  .sort(([a], [b]) => a.localeCompare(b, 'fr'))
  .map(([source, target]) => `  ${JSON.stringify(source)}: ${JSON.stringify(target)},`);

const output = `/**
 * Contenu éditorial traduit automatiquement du français vers l'anglais.
 * Clé = texte français exact, valeur = traduction anglaise.
 * Généré par scripts/generate-i18n-content.ts — à relire avant publication.
 */
export const contentTexts: Record<string, string> = {
${lines.join('\n')}
};
`;

writeFileSync('src/i18n/texts/content.ts', output, 'utf8');
console.log(`${entries.size} textes traduits -> src/i18n/texts/content.ts`);
