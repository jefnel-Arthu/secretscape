import React from 'react';

/**
 * Image de fond du hero : la cité lacustre de Ganvié, sur le lac Nokoué.
 *
 * L'ancienne vidéo de fond (plage de Cotonou) a été retirée au profit de
 * cette photographie : plus légère, plus rapide à charger et plus fidèle
 * à l'esprit « Cap Bénin ».
 */
const HERO_IMAGE_URL = '/images/localized/ganvie-6b0090.jpg';
const HERO_IMAGE_WEBP_URL = '/images/localized/ganvie-6b0090.webp';

export const HeroBackground: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden bg-[#0b1b2b]" aria-hidden="true">
    <picture>
      <source srcSet={HERO_IMAGE_WEBP_URL} type="image/webp" />
      <img
        src={HERO_IMAGE_URL}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </picture>
  </div>
);
