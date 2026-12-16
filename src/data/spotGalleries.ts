/**
 * Galeries photographiques des lieux de la page « Où aller ».
 *
 * Chaque lieu dispose d’au moins cinq visuels qui lui sont propres :
 * le hero ne fait défiler que ceux-là, jamais les photos d’un autre lieu.
 * Les visuels Wikimedia Commons sont crédités dans imageCredits.json.
 */

/** Galerie complète, dans l’ordre : visuel cliqué puis les autres photos du lieu. */
export const CARD_GALLERIES: Record<string, string[]> = {
  'ganvie': [
      '/images/localized/ganvie-6b0090.jpg',
      '/images/localized/gallery-ganvie-1.jpg',
      '/images/localized/gallery-ganvie-2.jpg',
      '/images/localized/gallery-ganvie-3.jpg',
      '/images/localized/gallery-ganvie-4.jpg',
    ],
  'arene-ouidah': [
      '/images/localized/arene-ouidah.jpg',
      '/images/localized/arene-ouidah-2.jpg',
      '/images/localized/arene-ouidah-3.jpg',
      '/images/localized/gallery-arene-ouidah-1.jpg',
      '/images/localized/gallery-arene-ouidah-2.jpg',
    ],
  'amazone': [
      '/images/gallery/plage-amazone.jpg',
      '/images/localized/gallery-amazone-1.jpg',
      '/images/localized/gallery-amazone-2.jpg',
      '/images/localized/gallery-amazone-3.jpg',
      '/images/localized/gallery-amazone-4.jpg',
    ],
  'bouche-roy': [
      '/images/localized/spot-grandpopo-bouche-3f6adc.jpg',
      '/images/localized/gallery-bouche-roy-1.jpg',
      '/images/localized/gallery-bouche-roy-2.jpg',
      '/images/localized/gallery-bouche-roy-3.jpg',
      '/images/localized/gallery-bouche-roy-4.jpg',
    ],
  'kpasse': [
      '/images/localized/kpasse-foret.jpg',
      '/images/localized/gallery-kpasse-1.jpg',
      '/images/localized/gallery-kpasse-2.jpg',
      '/images/localized/gallery-kpasse-3.jpg',
      '/images/localized/gallery-kpasse-4.jpg',
    ],
  'mosquee': [
      '/images/localized/porto-novo-mosquee.jpg',
      '/images/localized/gallery-mosquee-1.jpg',
      '/images/localized/gallery-mosquee-2.jpg',
      '/images/localized/gallery-mosquee-3.jpg',
      '/images/localized/gallery-mosquee-4.jpg',
    ],
  'porte': [
      '/images/localized/spot-ouidah-porte-7b413a.jpg',
      '/images/localized/ouidah-porte-non-retour.jpg',
      '/images/localized/gallery-porte-1.jpg',
      '/images/localized/gallery-porte-2.jpg',
      '/images/localized/gallery-porte-3.jpg',
    ],
  'riviere': [
      '/images/localized/spot-riviere-noire-cotonou-13f64a-800.jpg',
      '/images/localized/gallery-riviere-1.jpg',
      '/images/localized/gallery-riviere-2.jpg',
      '/images/localized/gallery-riviere-3.jpg',
      '/images/localized/gallery-riviere-4.jpg',
    ],
  'captifs': [
      '/images/localized/gallery-captifs-1.jpg',
      '/images/localized/gallery-captifs-2.jpg',
      '/images/localized/gallery-captifs-3.jpg',
      '/images/localized/gallery-captifs-4.jpg',
      '/images/localized/gallery-captifs-5.jpg',
    ],
  'cotonou': [
      '/images/localized/cotonou-15460d.jpg',
      '/images/localized/cotonou-5951af.jpg',
      '/images/localized/gallery-cotonou-1.jpg',
      '/images/localized/gallery-cotonou-2.jpg',
      '/images/localized/gallery-cotonou-3.jpg',
    ],
  'ouidah': [
      '/images/gallery/ouidah-rond-point.jpg',
      '/images/localized/ouidah-7f9923.jpg',
      '/images/localized/spot-ouidah-porte-7b413a.jpg',
      '/images/localized/ouidah-porte-non-retour.jpg',
      '/images/localized/gallery-ouidah-1.jpg',
    ],
  'porto-novo': [
      '/images/localized/porto-novo-mosquee.jpg',
      '/images/localized/gallery-porto-novo-1.jpg',
      '/images/localized/gallery-porto-novo-2.jpg',
      '/images/localized/gallery-porto-novo-3.jpg',
      '/images/localized/gallery-porto-novo-4.jpg',
    ],
  'so-ava': [
      '/images/localized/ganvie-5096cd.jpg',
      '/images/localized/gallery-so-ava-1.jpg',
      '/images/localized/gallery-so-ava-2.jpg',
      '/images/localized/gallery-so-ava-3.jpg',
      '/images/localized/gallery-so-ava-4.jpg',
    ],
  'grand-popo': [
      '/images/localized/grand-popo-3a6ca6.jpg',
      '/images/localized/spot-grandpopo-bouche-3f6adc.jpg',
      '/images/localized/gallery-grand-popo-1.jpg',
      '/images/localized/gallery-grand-popo-2.jpg',
      '/images/localized/gallery-grand-popo-3.jpg',
    ],
  'abomey': [
      '/images/localized/abomey-palais.jpg',
      '/images/localized/gallery-abomey-1.jpg',
      '/images/localized/gallery-abomey-2.jpg',
      '/images/localized/gallery-abomey-3.jpg',
      '/images/localized/gallery-abomey-4.jpg',
    ],
  'dassa': [
      '/images/localized/dassa-collines.jpg',
      '/images/localized/gallery-dassa-1.jpg',
      '/images/localized/gallery-dassa-2.jpg',
      '/images/localized/gallery-dassa-3.jpg',
      '/images/localized/gallery-dassa-4.jpg',
    ],
  'natitingou': [
      '/images/localized/savane-du-parc-national-de-la-pendjari-390588.jpg',
      '/images/localized/gallery-natitingou-1.jpg',
      '/images/localized/gallery-natitingou-2.jpg',
      '/images/localized/gallery-natitingou-3.jpg',
      '/images/localized/gallery-natitingou-4.jpg',
    ],
};

/** Repli par identifiant de fiche (recherche, favoris, lien direct). */
export const SPOT_GALLERIES: Record<string, string[]> = {
  'spot-ganvie-1': [
      '/images/localized/ganvie-6b0090.jpg',
      '/images/localized/gallery-ganvie-1.jpg',
      '/images/localized/gallery-ganvie-2.jpg',
      '/images/localized/gallery-ganvie-3.jpg',
      '/images/localized/gallery-ganvie-4.jpg',
    ],
  'spot-ouidah-arene': [
      '/images/localized/arene-ouidah.jpg',
      '/images/localized/arene-ouidah-2.jpg',
      '/images/localized/arene-ouidah-3.jpg',
      '/images/localized/gallery-arene-ouidah-1.jpg',
      '/images/localized/gallery-arene-ouidah-2.jpg',
    ],
  'spot-amazone-esplanade': [
      '/images/gallery/plage-amazone.jpg',
      '/images/localized/gallery-amazone-1.jpg',
      '/images/localized/gallery-amazone-2.jpg',
      '/images/localized/gallery-amazone-3.jpg',
      '/images/localized/gallery-amazone-4.jpg',
    ],
  'spot-grandpopo-bouche': [
      '/images/localized/spot-grandpopo-bouche-3f6adc.jpg',
      '/images/localized/gallery-bouche-roy-1.jpg',
      '/images/localized/gallery-bouche-roy-2.jpg',
      '/images/localized/gallery-bouche-roy-3.jpg',
      '/images/localized/gallery-bouche-roy-4.jpg',
    ],
  'spot-ouidah-kpasse': [
      '/images/localized/kpasse-foret.jpg',
      '/images/localized/gallery-kpasse-1.jpg',
      '/images/localized/gallery-kpasse-2.jpg',
      '/images/localized/gallery-kpasse-3.jpg',
      '/images/localized/gallery-kpasse-4.jpg',
    ],
  'spot-portonovo-mosquee': [
      '/images/localized/porto-novo-mosquee.jpg',
      '/images/localized/gallery-mosquee-1.jpg',
      '/images/localized/gallery-mosquee-2.jpg',
      '/images/localized/gallery-mosquee-3.jpg',
      '/images/localized/gallery-mosquee-4.jpg',
    ],
  'spot-ouidah-porte': [
      '/images/localized/spot-ouidah-porte-7b413a.jpg',
      '/images/localized/ouidah-porte-non-retour.jpg',
      '/images/localized/gallery-porte-1.jpg',
      '/images/localized/gallery-porte-2.jpg',
      '/images/localized/gallery-porte-3.jpg',
    ],
  'spot-riviere-noire-cotonou': [
      '/images/localized/spot-riviere-noire-cotonou-13f64a-800.jpg',
      '/images/localized/gallery-riviere-1.jpg',
      '/images/localized/gallery-riviere-2.jpg',
      '/images/localized/gallery-riviere-3.jpg',
      '/images/localized/gallery-riviere-4.jpg',
    ],
  'spot-ouidah-route-captifs': [
      '/images/localized/gallery-captifs-1.jpg',
      '/images/localized/gallery-captifs-2.jpg',
      '/images/localized/gallery-captifs-3.jpg',
      '/images/localized/gallery-captifs-4.jpg',
      '/images/localized/gallery-captifs-5.jpg',
    ],
  'spot-cotonou-zinsou': [
      '/images/localized/cotonou-15460d.jpg',
      '/images/localized/cotonou-5951af.jpg',
      '/images/localized/gallery-cotonou-1.jpg',
      '/images/localized/gallery-cotonou-2.jpg',
      '/images/localized/gallery-cotonou-3.jpg',
    ],
  'spot-abomey-1': [
      '/images/localized/abomey-palais.jpg',
      '/images/localized/gallery-abomey-1.jpg',
      '/images/localized/gallery-abomey-2.jpg',
      '/images/localized/gallery-abomey-3.jpg',
      '/images/localized/gallery-abomey-4.jpg',
    ],
  'spot-dassa-1': [
      '/images/localized/dassa-collines.jpg',
      '/images/localized/gallery-dassa-1.jpg',
      '/images/localized/gallery-dassa-2.jpg',
      '/images/localized/gallery-dassa-3.jpg',
      '/images/localized/gallery-dassa-4.jpg',
    ],
  'spot-kota': [
      '/images/localized/savane-du-parc-national-de-la-pendjari-390588.jpg',
      '/images/localized/gallery-natitingou-1.jpg',
      '/images/localized/gallery-natitingou-2.jpg',
      '/images/localized/gallery-natitingou-3.jpg',
      '/images/localized/gallery-natitingou-4.jpg',
    ],
};
