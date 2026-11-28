/** Supprime les clés dupliquées dans les dictionnaires générés. */
import { readFileSync, writeFileSync } from 'node:fs';

const FILES = ['es', 'pt', 'it', 'ht'].map((code) => `src/i18n/texts/lang.${code}.ts`);

for (const path of FILES) {
  const lines = readFileSync(path, 'utf8').split(/\r?\n/);
  const seenPerObject = new Set<string>();
  let currentObject = '';
  const output: string[] = [];
  let removed = 0;

  for (const line of lines) {
    const objectMatch = line.match(/^export const (ui\w+|texts\w+):/);
    if (objectMatch) {
      currentObject = objectMatch[1];
      seenPerObject.clear();
    }
    const keyMatch = line.match(/^\s+"((?:[^"\\]|\\.)*)":/);
    const key = keyMatch ? `${currentObject}::${keyMatch[1]}` : null;
    if (key && seenPerObject.has(key)) {
      removed += 1;
      continue;
    }
    if (key) seenPerObject.add(key);
    output.push(line);
  }

  writeFileSync(path, output.join('\n'), 'utf8');
  console.log(`${path} : ${removed} doublon(s) supprimé(s).`);
}
