export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  image: string;
  credit: string;
  creditUrl: string;
}

/**
 * Trois photos pour la petite bande de l'accueil. Visuels copiés dans
 * `/images/gallery/` : aucune vidéo n'est chargée ni lue.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'plage-amazone',
    title: 'La plage Amazone vue du ciel',
    location: 'Cotonou · Atlantique',
    image: '/images/gallery/plage-amazone.jpg',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/plage-amazone-17634881/',
  },
  {
    id: 'ouidah-rond-point',
    title: 'Le rond-point de Ouidah',
    location: 'Ouidah · Atlantique',
    image: '/images/gallery/ouidah-rond-point.jpg',
    credit: 'mataki klimtetou / Pexels',
    creditUrl: 'https://www.pexels.com/video/historique-17511221/',
  },
  {
    id: 'lagoon-pirogue',
    title: 'Glisser sur le lagon',
    location: 'Bénin · Lac Nokoué',
    image: '/images/gallery/lagoon-pirogue.jpg',
    credit: 'Kevin lk / Pexels',
    creditUrl:
      'https://www.pexels.com/video/tranquil-boat-ride-in-benin-lagoon-37627797/',
  },
];
