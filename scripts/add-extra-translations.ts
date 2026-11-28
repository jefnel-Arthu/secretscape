/** Ajoute les traductions des libellés créés après la génération des dictionnaires. */
import { readFileSync, writeFileSync } from 'node:fs';

type Lang = 'es' | 'pt' | 'it' | 'ht';

const EXTRA: Record<Lang, Record<string, string>> = {
  es: {
    Inspirations: 'Inspiraciones',
    Villes: 'Ciudades',
    'Voir plus': 'Ver más',
    Précédent: 'Anterior',
    Suivant: 'Siguiente',
    Retour: 'Volver',
    'Où aller': 'Dónde ir',
    Réserver: 'Reservar',
    'Voir la localisation': 'Ver la ubicación',
    'Cap Bénin · Guide de voyage': 'Cap Bénin · Guía de viaje',
    'Où aller au Bénin ?': '¿Dónde ir en Benín?',
    'Un pays, mille façons de le découvrir.': 'Un país, mil formas de descubrirlo.',
    'Des expériences à vivre': 'Experiencias para vivir',
    'Des escales à explorer': 'Escalas para explorar',
    'Faites défiler pour explorer': 'Desliza para explorar',
    'L’Arène de Ouidah': 'La Arena de Ouidah',
    'L’Esplanade de l’Amazone': 'La Explanada de la Amazonía',
    'La Bouche du Roy': 'La Boca del Roy',
    'La Forêt sacrée de Kpassè': 'El Bosque Sagrado de Kpassè',
    'La Grande Mosquée afro-brésilienne de Porto-Novo':
      'La Gran Mezquita afrobrasileña de Porto-Novo',
    'La Porte du Non-Retour': 'La Puerta del No Retorno',
    'La Route des Captifs': 'La Ruta de los Cautivos',
    'Porto-Novo': 'Porto-Novo',
    'Sô-Ava (Ganvié)': 'Sô-Ava (Ganvié)',
    'Dassa-Zoumè': 'Dassa-Zoumè',
  },
  pt: {
    Inspirations: 'Inspirações',
    Villes: 'Cidades',
    'Voir plus': 'Ver mais',
    Précédent: 'Anterior',
    Suivant: 'Próximo',
    Retour: 'Voltar',
    'Où aller': 'Aonde ir',
    Réserver: 'Reservar',
    'Voir la localisation': 'Ver a localização',
    'Cap Bénin · Guide de voyage': 'Cap Bénin · Guia de viagem',
    'Où aller au Bénin ?': 'Onde ir no Benim?',
    'Un pays, mille façons de le découvrir.': 'Um país, mil formas de descobri-lo.',
    'Des expériences à vivre': 'Experiências para viver',
    'Des escales à explorer': 'Paragens para explorar',
    'Faites défiler pour explorer': 'Deslize para explorar',
    'L’Arène de Ouidah': 'A Arena de Ouidah',
    'L’Esplanade de l’Amazone': 'A Esplanada da Amazônia',
    'La Bouche du Roy': 'A Foz do Roy',
    'La Forêt sacrée de Kpassè': 'A Floresta Sagrada de Kpassè',
    'La Grande Mosquée afro-brésilienne de Porto-Novo':
      'A Grande Mesquita afro-brasileira de Porto-Novo',
    'La Porte du Non-Retour': 'A Porta do Não Retorno',
    'La Route des Captifs': 'A Rota dos Cativos',
    'Porto-Novo': 'Porto-Novo',
    'Sô-Ava (Ganvié)': 'Sô-Ava (Ganvié)',
    'Dassa-Zoumè': 'Dassa-Zoumè',
  },
  it: {
    Inspirations: 'Ispirazioni',
    Villes: 'Città',
    'Voir plus': 'Vedi altro',
    Précédent: 'Precedente',
    Suivant: 'Successivo',
    Retour: 'Indietro',
    'Où aller': 'Dove andare',
    Réserver: 'Prenota',
    'Voir la localisation': 'Vedi la posizione',
    'Cap Bénin · Guide de voyage': 'Cap Bénin · Guida di viaggio',
    'Où aller au Bénin ?': 'Dove andare in Benin?',
    'Un pays, mille façons de le découvrir.': 'Un paese, mille modi per scoprirlo.',
    'Des expériences à vivre': 'Esperienze da vivere',
    'Des escales à explorer': 'Tappe da esplorare',
    'Faites défiler pour explorer': 'Scorri per esplorare',
    'L’Arène de Ouidah': "L'Arena di Ouidah",
    'L’Esplanade de l’Amazone': "La Spianata delle Amazzoni",
    'La Bouche du Roy': 'La Foce del Roy',
    'La Forêt sacrée de Kpassè': 'La Foresta Sacra di Kpassè',
    'La Grande Mosquée afro-brésilienne de Porto-Novo':
      'La Grande Moschea afro-brasiliana di Porto-Novo',
    'La Porte du Non-Retour': 'La Porta del Non Ritorno',
    'La Route des Captifs': 'La Via dei Prigionieri',
    'Porto-Novo': 'Porto-Novo',
    'Sô-Ava (Ganvié)': 'Sô-Ava (Ganvié)',
    'Dassa-Zoumè': 'Dassa-Zoumè',
  },
  ht: {
    Inspirations: 'Enspirasyon',
    Villes: 'Vil yo',
    'Voir plus': 'Wè plis',
    Précédent: 'Anvan',
    Suivant: 'Swiv',
    Retour: 'Retounen',
    'Où aller': 'Ki kote ale',
    Réserver: 'Rezève',
    'Voir la localisation': 'Wè kote a',
    'Cap Bénin · Guide de voyage': 'Cap Bénin · Gid vwayaj',
    'Où aller au Bénin ?': 'Ki kote ale nan Benen?',
    'Un pays, mille façons de le découvrir.': 'Yon peyi, mil fason pou dekouvri li.',
    'Des expériences à vivre': 'Eksperyans pou viv',
    'Des escales à explorer': 'Kote pou eksplore',
    'Faites défiler pour explorer': 'Glise pou eksplore',
    'L’Arène de Ouidah': 'Arèn nan Ouidah',
    'L’Esplanade de l’Amazone': 'Eskanad Amazon an',
    'La Bouche du Roy': 'Bouch Roy la',
    'La Forêt sacrée de Kpassè': 'Forè sakre Kpassè a',
    'La Grande Mosquée afro-brésilienne de Porto-Novo':
      'Gran Moske afro-brezilyen de Porto-Novo',
    'La Porte du Non-Retour': 'Pòt San-Retou a',
    'La Route des Captifs': 'Wout kaptif yo',
    'Porto-Novo': 'Porto-Novo',
    'Sô-Ava (Ganvié)': 'Sô-Ava (Ganvié)',
    'Dassa-Zoumè': 'Dassa-Zoumè',
  },
};

for (const [code, entries] of Object.entries(EXTRA) as [Lang, Record<string, string>][]) {
  const path = `src/i18n/texts/lang.${code}.ts`;
  const source = readFileSync(path, 'utf8');
  const lines = Object.entries(entries)
    .map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)},`)
    .join('\n');
  if (!lines) {
    console.log(`${code} : aucun libellé à ajouter.`);
    continue;
  }
  let updated = source;

  // Les libellés UI sont dans ui<Lang>, les titres de cartes dans texts<Lang>.
  const exportNames: Record<Lang, [string, string]> = {
    es: ['uiEs', 'textsEs'],
    pt: ['uiPt', 'textsPt'],
    it: ['uiIt', 'textsIt'],
    ht: ['uiHt', 'textsHt'],
  };
  for (const exportName of exportNames[code]) {
    const marker = new RegExp(`(export const ${exportName}: Record<string, string> = \\{)`);
    if (!marker.test(updated)) throw new Error(`Marqueur ${exportName} introuvable dans ${path}`);
    updated = updated.replace(marker, `$1\n${lines}`);
  }
  if (updated === source) throw new Error(`Marqueur introuvable dans ${path}`);
  writeFileSync(path, updated, 'utf8');
  console.log(`${code} : ${Object.keys(entries).length} libellés ajoutés dans ui + texts.`);
}
