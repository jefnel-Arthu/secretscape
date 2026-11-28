import React from 'react';
import { Bookmark, ArrowRight, Compass } from 'lucide-react';
import { HiddenSpot } from '../types';
import { SpotCard } from './SpotCard';
import { useLanguage } from '../i18n/LanguageContext';

interface FavoritesViewProps {
  spots: HiddenSpot[];
  favorites: string[];
  onSelectSpot: (spot: HiddenSpot) => void;
  onAddToCalendar: (spot: HiddenSpot) => void;
  onToggleFavorite: (spot: HiddenSpot) => void;
  onExplore: () => void;
}

/** Page « Mes favoris » reprenant la charte premium de l'accueil. */
export const FavoritesView: React.FC<FavoritesViewProps> = ({
  spots,
  favorites,
  onSelectSpot,
  onAddToCalendar,
  onToggleFavorite,
  onExplore,
}) => {
  const { tx } = useLanguage();
  const favoriteSpots = spots.filter((s) => favorites.includes(s.id));

  return (
    <div className="min-h-full bg-[#F6F3EE]">
      {/* En-tête */}
      <section className="relative overflow-hidden bg-[#11382E] py-12 sm:py-16">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(70% 80% at 80% 0%, rgba(217,164,65,.20) 0%, rgba(17,56,46,0) 70%)',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/60 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.35em] uppercase text-[#D9A441]">
            {tx('Ma sélection')}
          </p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl text-white sm:text-4xl">
                {tx('Mes lieux favoris')}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
                {tx('Les adresses que vous avez gardées précieusement, réunies au même endroit pour préparer votre prochain voyage.')}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9A441]/40 bg-white/5 px-4 py-2 text-xs font-semibold text-[#D9A441]">
              <Bookmark className="h-3.5 w-3.5 fill-current" />
              {favoriteSpots.length} {favoriteSpots.length > 1 ? tx('lieux') : tx('lieu')}
            </span>
          </div>
        </div>
      </section>

      {/* Contenu */}
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {favoriteSpots.length === 0 ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[#E7E2D8] bg-white px-8 py-16 text-center shadow-sm">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D9A441]/10">
              <Bookmark className="h-6 w-6 text-[#B07A1E]" />
            </span>
            <h2 className="mt-5 font-display text-xl text-[#11382E]">
              {tx('Aucun favori pour le moment')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-500">
              {tx('Cliquez sur le marque-page d’un lieu pour le retrouver ici.')}
            </p>
            <button
              type="button"
              onClick={onExplore}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#11382E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#0b2a23] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
            >
              <Compass className="h-4 w-4 text-[#D9A441]" />
              {tx('Explorer les lieux')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteSpots.map((spot) => (
              <SpotCard
                key={spot.id}
                spot={spot}
                onSelectSpot={onSelectSpot}
                onAddToCalendar={onAddToCalendar}
                onToggleFavorite={onToggleFavorite}
                isFavorite={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
