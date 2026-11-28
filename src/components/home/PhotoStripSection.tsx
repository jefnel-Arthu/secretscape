import React from 'react';
import { MapPin } from 'lucide-react';
import { GALLERY_PHOTOS } from '../../data/photoGallery';
import { useLanguage } from '../../i18n/LanguageContext';

/** Trois haltes suffisent : plage, patrimoine et lagune. */
const FEATURED_IDS = ['plage-amazone', 'ouidah-rond-point', 'lagoon-pirogue'];

/**
 * Petite bande photo de l'accueil : trois images, aucune interaction,
 * aucun filtre ni visionneuse. Juste un rappel visuel entre deux sections.
 */
export const PhotoStripSection: React.FC = () => {
  const { tx } = useLanguage();
  const photos = FEATURED_IDS.map((id) =>
    GALLERY_PHOTOS.find((photo) => photo.id === id),
  ).filter((photo): photo is (typeof GALLERY_PHOTOS)[number] => Boolean(photo));

  return (
    <section className="bg-[#0b1b2b] py-10 sm:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.35em] uppercase text-[#D9A441]">
              {tx('Carnet de voyage')}
            </p>
            <h2 className="mt-1.5 font-serif text-2xl text-white sm:text-3xl">
              {tx('Le Bénin en images')}
            </h2>
          </div>
          <p className="text-xs text-white/45">{tx('Trois haltes, trois visages du pays.')}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              className="group relative aspect-[16/9] overflow-hidden rounded-xl bg-stone-900"
            >
              <img
                src={photo.image}
                alt={tx(photo.title)}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07131f]/90 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#D9A441]">
                  <MapPin className="h-3 w-3" />
                  {tx(photo.location)}
                </span>
                <span className="mt-1 block font-serif text-base text-white sm:text-lg">
                  {tx(photo.title)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-3 text-[10px] text-white/30">
          {tx('Photos :')}{' '}
          {photos.map((photo, index) => (
            <React.Fragment key={photo.id}>
              {index > 0 && ' · '}
              <a
                href={photo.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-white/60"
              >
                {tx(photo.credit)}
              </a>
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
};
