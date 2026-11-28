import { VideoClip, VideoTheme } from '../types';

/**
 * Clips libres de droits (licence Pexels) hébergés dans `public/videos/`.
 * Les plans tournés au Bénin sont privilégiés ; les autres sont signalés
 * comme illustrations dans `note` et crédités individuellement.
 */
export const VIDEO_CLIPS: VideoClip[] = [
  {
    id: 'plage-amazone',
    title: 'La plage Amazone vue du ciel',
    location: 'Cotonou · Atlantique',
    theme: 'littoral',
    description:
      "Le littoral béninois déroule ses couchers de soleil et ses pirogues. Un plan drone pour entrer directement dans l'atmosphère de Cotonou.",
    src: '/videos/plage-amazone-cotonou.mp4',
    poster: '/videos/plage-amazone-cotonou-poster.jpg',
    duration: '0:31',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/plage-amazone-17634881/',
    featured: true,
  },
  {
    id: 'plage-palmiers',
    title: 'Palmes et vagues',
    location: 'Cotonou · Atlantique',
    theme: 'littoral',
    description:
      "La côte vue d'en haut : cocotiers, sable clair et rouleaux de l'Atlantique. Le Bénin côté carte postale, sans filtre.",
    src: '/videos/cotonou-plage-palmiers.mp4',
    poster: '/videos/cotonou-plage-palmiers-poster.jpg',
    duration: '0:28',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/plage-17616828/',
    featured: true,
  },
  {
    id: 'ouidah-rond-point',
    title: 'Le rond-point de Ouidah',
    location: 'Ouidah · Atlantique',
    theme: 'patrimoine',
    description:
      "Le cœur vivant de Ouidah, ville de mémoire et de traditions. Les motos, les étals et la poussière dorée racontent le quotidien.",
    src: '/videos/ouidah-rond-point.mp4',
    poster: '/videos/ouidah-rond-point-poster.jpg',
    duration: '0:05',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/historique-17511221/',
    featured: true,
  },
  {
    id: 'ouidah-aerien',
    title: 'Ouidah depuis les airs',
    location: 'Ouidah · Atlantique',
    theme: 'patrimoine',
    description:
      "Une vue aérienne apaisée de la cité historique, entre routes, palmeraies et architectures qui gardent la trace des royaumes.",
    src: '/videos/ouidah-vue-aerienne.mp4',
    poster: '/videos/ouidah-vue-aerienne-poster.jpg',
    duration: '0:12',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/historique-17511220/',
    featured: true,
  },
  {
    id: 'amazone-monument',
    title: 'Le monument des Amazones',
    location: 'Cotonou · Littoral',
    theme: 'patrimoine',
    description:
      "Hommage aux guerrières du Dahomey, ce monument est l'un des repères les plus photographiés de la capitale économique.",
    src: '/videos/cotonou-monument-amazone.mp4',
    poster: '/videos/cotonou-monument-amazone-poster.jpg',
    duration: '0:05',
    credit: 'doctor on travel / Pexels',
    creditUrl: 'https://www.pexels.com/video/amazone-monument-in-cotonou-benin-38384036/',
    featured: true,
  },
  {
    id: 'statue-wendo',
    title: 'La statue WǸdo',
    location: 'Cotonou · Littoral',
    theme: 'patrimoine',
    description:
      "Un passage express devant la statue WǸdo, au cœur d'un square animé où se croisent habitants et voyageurs.",
    src: '/videos/cotonou-statue-wendo.mp4',
    poster: '/videos/cotonou-statue-wendo-poster.jpg',
    duration: '0:06',
    credit: 'Kevin lk / Pexels',
    creditUrl: 'https://www.pexels.com/video/majestic-wedo-statue-in-cotonou-s-public-square-40501707/',
    featured: true,
  },
  {
    id: 'vue-aerienne-benin',
    title: 'Le Bénin vu du ciel',
    location: 'Bénin · Vues aériennes',
    theme: 'nature',
    description:
      "Routes, villages et végétation tropicale : un travelling aérien qui montre à quel point le pays change de visage en quelques kilomètres.",
    src: '/videos/benin-vue-aerienne.mp4',
    poster: '/videos/benin-vue-aerienne-poster.jpg',
    duration: '0:06',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/lac-17505954/',
  },
  {
    id: 'lagoon-pirogue',
    title: 'Glisser sur le lagon',
    location: 'Bénin · Lac Nokoué',
    theme: 'nature',
    description:
      "L'eau, les pirogues et la lumière de fin de journée : l'ambiance des villages lacustres comme on l'imagine, et comme on la vit.",
    src: '/videos/benin-lagoon-pirogue.mp4',
    poster: '/videos/benin-lagoon-pirogue-poster.jpg',
    duration: '0:19',
    credit: 'Kevin lk / Pexels',
    creditUrl: 'https://www.pexels.com/video/tranquil-boat-ride-in-benin-lagoon-37627797/',
  },
  {
    id: 'marche-couleurs',
    title: 'Le marché en mouvement',
    location: 'Afrique de l’Ouest · Marché',
    theme: 'culture',
    description:
      "Étals, passants, couleurs et négociations : la scène de marché comme un théâtre vivant, filmée au plus près.",
    src: '/videos/marche-africain.mp4',
    poster: '/videos/marche-africain-poster.jpg',
    duration: '0:13',
    credit: 'N Daniels Studios / Pexels',
    creditUrl: 'https://www.pexels.com/video/market-20450662/',
    note: 'Plan d’illustration (Afrique de l’Ouest), non tourné au Bénin.',
  },
  {
    id: 'marche-coucher-soleil',
    title: 'Marché au soleil couchant',
    location: 'Afrique de l’Ouest · Marché',
    theme: 'culture',
    description:
      "La dernière lumière tombe sur les motos et les étals. Une ambiance de fin de journée qui ressemble à celles des grands marchés béninois.",
    src: '/videos/marche-coucher-soleil.mp4',
    poster: '/videos/marche-coucher-soleil-poster.jpg',
    duration: '0:21',
    credit: 'Bashir Hussaini Ahmed / Pexels',
    creditUrl:
      'https://www.pexels.com/video/bustling-african-street-market-at-sunset-30099376/',
    note: 'Plan d’illustration tourné au Nigeria.',
  },
  {
    id: 'savane-doree',
    title: 'La savane dorée',
    location: 'Ambiance Pendjari · Savane',
    theme: 'nature',
    description:
      "Herbes hautes, lumière basse et silence : l'image même des fins de journée dans le nord du Bénin.",
    src: '/videos/savane-coucher-soleil.mp4',
    poster: '/videos/savane-coucher-soleil-poster.jpg',
    duration: '0:17',
    credit: 'Magda Ehlers / Pexels',
    creditUrl: 'https://www.pexels.com/video/landscape-of-savannah-at-sunset-9773765/',
    note: 'Plan d’illustration de savane, non tourné dans le parc de la Pendjari.',
  },
  {
    id: 'elephants-savane',
    title: 'Éléphants dans la savane',
    location: 'Faune africaine · Illustration',
    theme: 'nature',
    description:
      "Un troupeau en liberté, entre herbe verte et poussière. Un rappel de la richesse faunique des grands espaces ouest-africains.",
    src: '/videos/elephants-savane.mp4',
    poster: '/videos/elephants-savane-poster.jpg',
    duration: '0:17',
    credit: 'nine lives films / Pexels',
    creditUrl: 'https://www.pexels.com/video/a-grassland-with-elephants-7499056/',
    note: 'Plan d’illustration tourné au Kenya (Amboseli).',
  },
];

/** Clips de la playlist du hero, dans l'ordre de diffusion. */
export const HERO_VIDEOS: VideoClip[] = VIDEO_CLIPS.filter((clip) => clip.featured);

export const VIDEO_THEMES: { key: VideoTheme | 'tous'; label: string }[] = [
  { key: 'tous', label: 'Tout voir' },
  { key: 'littoral', label: 'Littoral' },
  { key: 'patrimoine', label: 'Patrimoine' },
  { key: 'culture', label: 'Culture' },
  { key: 'nature', label: 'Nature' },
];
