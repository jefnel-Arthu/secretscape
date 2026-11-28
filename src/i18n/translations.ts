import { homeTexts } from './texts/home';
import { placesTexts } from './texts/places';
import { travelTexts } from './texts/travel';
import { adminTexts } from './texts/admin';
import { miscTexts } from './texts/misc';
import { contentTexts } from './texts/content';
import { uiEs, textsEs } from './texts/lang.es';
import { uiPt, textsPt } from './texts/lang.pt';
import { uiIt, textsIt } from './texts/lang.it';
import { uiHt, textsHt } from './texts/lang.ht';

/** Langues prises en charge par l'interface. */
export type Language = 'fr' | 'en' | 'es' | 'pt' | 'it' | 'ht';

/** Langues disponibles dans le sélecteur, avec leur nom natif. */
export const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt', label: 'Português' },
  { code: 'it', label: 'Italiano' },
  { code: 'ht', label: 'Kreyòl ayisyen' },
];

export const SUPPORTED_LANGUAGES: Language[] = LANGUAGE_OPTIONS.map((option) => option.code);

/**
 * Dictionnaires de l'interface (en-tête, pied de page, pages légales) et des textes éditoriaux.
 * Les traductions générées sont à relire avant publication.
 */
export const translations: Record<Language, Record<string, string>> = {
  fr: {
    'nav.home': 'Accueil',
    'nav.places': 'Lieux',
    'nav.agenda': 'Agenda',
    'nav.souvenirs': 'Souvenirs',
    'nav.plan': 'Planifier',
    'nav.favorites': 'Favoris',
    'nav.whereToGo': 'Où aller',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',

    'header.search': 'Rechercher un lieu secret...',
    'header.allCities': 'Toutes',
    'header.cta': 'Créer mon voyage',
    'header.ctaShort': 'Voyager',
    'header.language': 'Langue',

    'footer.tagline':
      'Les lieux secrets du Bénin, racontés par ceux qui y vivent. Des adresses vérifiées, des itinéraires modulables et des guides locaux rémunérés.',
    'footer.location': 'Cotonou, Bénin · Agence locale',
    'footer.explore': 'Explorer',
    'footer.prepare': 'Préparer',
    'footer.ecosystem': 'Écosystème',
    'footer.follow': 'Suivez-nous',
    'footer.contact': 'Nous joindre',
    'footer.circuits': 'Circuits sur mesure',
    'footer.excursions': 'Excursions',
    'footer.hotels': 'Hébergements',
    'footer.agenda': 'Agenda culturel',
    'footer.services': 'Nos services',
    'footer.government': 'Gouvernement du Bénin',
    'footer.ministry': 'Ministère du tourisme',
    'footer.beninTourisme': 'Bénin Tourisme',
    'footer.evisa': 'e-Visa en ligne',
    'footer.officialBaseline': 'Le portail de la destination Bénin',
    'footer.propose': 'Proposer un lieu',
    'footer.credits': 'Crédits photos',
    'footer.legal': 'Mentions légales',
    'footer.terms': 'Conditions générales',
    'footer.privacy': 'Confidentialité',
    'footer.cookies': 'Cookies',
    'footer.rights': 'Tous droits réservés.',
    'footer.operational': 'Site opérationnel',
    'footer.external': 'Ouvre un nouvel onglet',
    'footer.backToTop': 'Retour en haut',

    'legal.title': 'Informations légales',
    'legal.subtitle': 'Les informations essentielles sur l’utilisation de ce site.',
    'legal.back': 'Retour au site',
    'legal.tab.mentions': 'Mentions légales',
    'legal.tab.terms': 'Conditions générales',
    'legal.tab.privacy': 'Confidentialité',
    'legal.tab.cookies': 'Cookies',
    'legal.note':
      'Ces textes sont fournis à titre indicatif et doivent être validés avant publication.',
    'legal.mentions.body':
      'Cap Bénin est un guide de découverte du Bénin présentant des lieux, des itinéraires et des informations pratiques à destination des voyageurs.\n\nLe contenu du site est fourni à titre informatif. Les horaires, tarifs et conditions d’accès des lieux mentionnés peuvent évoluer : il est recommandé de vérifier ces informations auprès des opérateurs concernés avant tout déplacement.\n\nL’hébergement, la maintenance et la protection des données du site sont assurés par l’équipe du projet. Pour toute question, utilisez la page Contact.',
    'legal.terms.body':
      'L’utilisation de Cap Bénin est libre et gratuite. Elle implique l’acceptation des présentes conditions.\n\nLes fiches et itinéraires proposés sont des suggestions de voyage. Ils ne constituent ni une offre commerciale, ni une réservation, ni un contrat de prestation. La responsabilité du site ne saurait être engagée pour des informations obsolètes ou pour les services fournis par des tiers.\n\nChaque utilisateur reste responsable de la préparation de son séjour, notamment des formalités d’entrée, de l’assurance et du respect de la réglementation locale.',
    'legal.privacy.body':
      'Les données saisies sur le site (recherches, favoris, carnet de voyage, photos soumises) sont enregistrées localement sur votre appareil ou dans les bases du service lorsque la fonctionnalité le nécessite.\n\nAucune donnée personnelle n’est vendue à des tiers. Les informations de contact transmises via le formulaire servent uniquement à répondre à votre demande.\n\nVous pouvez à tout moment demander la suppression de vos données en écrivant à l’adresse de contact indiquée sur le site.',
    'legal.cookies.body':
      'Ce site utilise des stockages locaux (localStorage) pour mémoriser vos préférences : langue, favoris, carnet de voyage et photos soumises. Ils ne permettent pas de vous identifier auprès de services tiers.\n\nAucun cookie publicitaire n’est déposé. Vous pouvez effacer ces données à tout moment depuis les paramètres de votre navigateur ; cela réinitialisera vos préférences et votre carnet.',
  },

  en: {
    'nav.home': 'Home',
    'nav.places': 'Places',
    'nav.agenda': 'Events',
    'nav.souvenirs': 'Memories',
    'nav.plan': 'Plan',
    'nav.favorites': 'Favorites',
    'nav.whereToGo': 'Where to go',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'header.search': 'Search a hidden place...',
    'header.allCities': 'All',
    'header.cta': 'Plan my trip',
    'header.ctaShort': 'Plan trip',
    'header.language': 'Language',

    'footer.tagline':
      'The hidden places of Benin, told by the people who live there. Verified addresses, flexible itineraries and paid local guides.',
    'footer.location': 'Cotonou, Benin · Local agency',
    'footer.explore': 'Explore',
    'footer.prepare': 'Plan',
    'footer.ecosystem': 'Ecosystem',
    'footer.follow': 'Follow us',
    'footer.contact': 'Contact us',
    'footer.circuits': 'Tailor-made trips',
    'footer.excursions': 'Excursions',
    'footer.hotels': 'Stays',
    'footer.agenda': 'Cultural calendar',
    'footer.services': 'Our services',
    'footer.government': 'Government of Benin',
    'footer.ministry': 'Ministry of Tourism',
    'footer.beninTourisme': 'Benin Tourism',
    'footer.evisa': 'Online e-Visa',
    'footer.officialBaseline': 'The destination portal for Benin',
    'footer.propose': 'Suggest a place',
    'footer.credits': 'Photo credits',
    'footer.legal': 'Legal notice',
    'footer.terms': 'Terms & conditions',
    'footer.privacy': 'Privacy policy',
    'footer.cookies': 'Cookies',
    'footer.rights': 'All rights reserved.',
    'footer.operational': 'Site operational',
    'footer.external': 'Opens in a new tab',
    'footer.backToTop': 'Back to top',

    'legal.title': 'Legal information',
    'legal.subtitle': 'Key information about using this website.',
    'legal.back': 'Back to the site',
    'legal.tab.mentions': 'Legal notice',
    'legal.tab.terms': 'Terms & conditions',
    'legal.tab.privacy': 'Privacy policy',
    'legal.tab.cookies': 'Cookies',
    'legal.note':
      'These texts are provided for guidance only and should be reviewed before publication.',
    'legal.mentions.body':
      'Cap Bénin is a discovery guide to Benin, featuring places, itineraries and practical information for travellers.\n\nThe content is provided for information purposes only. Opening hours, prices and access conditions may change: please check with the relevant operators before travelling.\n\nHosting, maintenance and data protection are handled by the project team. For any question, please use the Contact page.',
    'legal.terms.body':
      'Use of Cap Bénin is free and open. By using it, you accept these terms.\n\nThe listed places and itineraries are travel suggestions. They are not a commercial offer, a booking or a service contract. The site cannot be held responsible for outdated information or services provided by third parties.\n\nEach traveller remains responsible for preparing their trip, including entry formalities, insurance and compliance with local regulations.',
    'legal.privacy.body':
      'Data entered on the site (searches, favorites, trip calendar, submitted photos) is stored locally on your device or in the service database when a feature requires it.\n\nPersonal data is never sold to third parties. Contact details sent through the form are used only to answer your request.\n\nYou may request deletion of your data at any time using the contact address shown on the site.',
    'legal.cookies.body':
      'This site uses local storage (localStorage) to remember your preferences: language, favorites, trip calendar and submitted photos. It does not identify you to third-party services.\n\nNo advertising cookies are set. You can clear this data at any time in your browser settings; this will reset your preferences and calendar.',
  },

  es: uiEs,
  pt: uiPt,
  it: uiIt,
  ht: uiHt,
};

/** Traduit une clé, avec repli sur le français puis sur la clé elle-même. */
export const translate = (language: Language, key: string): string =>
  translations[language][key] ?? translations.fr[key] ?? key;

/**
 * Traduit un texte français tel qu'il apparaît dans le code ou dans les données.
 * Les textes absents du dictionnaire restent affichés en français.
 */
const textTranslations: Record<Language, Record<string, string>> = {
  fr: {},
  en: {
    ...homeTexts,
    ...placesTexts,
    ...travelTexts,
    ...adminTexts,
    ...miscTexts,
    ...contentTexts,
  },
  es: textsEs,
  pt: textsPt,
  it: textsIt,
  ht: textsHt,
};

export const translateText = (language: Language, text: string): string =>
  textTranslations[language]?.[text] ?? text;
