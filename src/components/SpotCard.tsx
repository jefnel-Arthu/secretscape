import React from 'react';
import { HiddenSpot } from '../types';
import { CATEGORY_LABELS } from '../data/hiddenSpots';
import { CalendarPlus, Bookmark, MapPin, Eye, Sparkles, Star, Footprints, ExternalLink, Navigation } from 'lucide-react';
import { openInGoogleMaps } from '../lib/googleMaps';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface SpotCardProps {
  spot: HiddenSpot;
  onSelectSpot: (spot: HiddenSpot) => void;
  onAddToCalendar: (spot: HiddenSpot) => void;
  onToggleFavorite: (spot: HiddenSpot) => void;
  isFavorite: boolean;
}

const LEVEL_STYLE: Record<string, string> = {
  facile: 'bg-[#11382E]/90 text-white',
  moyen: 'bg-[#D9A441] text-stone-950',
  insider: 'bg-[#7A3B34]/90 text-white',
};

export const SpotCard: React.FC<SpotCardProps> = ({
  spot,
  onSelectSpot,
  onAddToCalendar,
  onToggleFavorite,
  isFavorite,
}) => {
  const { tx } = useLanguage();
  const categoryInfo = CATEGORY_LABELS[spot.category] || {
    name: tx('Lieu secret'),
  };

  return (
    <div
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#EDE7DA] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#D9A441]/50 hover:shadow-xl hover:shadow-[#11382E]/10"
      onClick={() => onSelectSpot(spot)}
    >
      {/* Filet doré révélé au survol */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#D9A441] via-[#D9A441]/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      {/* Image */}
      <div className="relative h-52 shrink-0 overflow-hidden bg-[#E7E2D8]">
        <OptimizedImage
          src={spot.imageUrl}
          alt={tx(spot.title)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b2b]/85 via-[#0b1b2b]/10 to-transparent" />

        {/* Badges */}
        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold shadow-sm ${LEVEL_STYLE[spot.secretLevel] || 'bg-white/90 text-[#11382E]'}`}>
            {spot.secretLevel === 'facile'
              ? tx('Accessible')
              : spot.secretLevel === 'moyen'
                ? tx('Bien caché')
                : tx('Secret d’initié')}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(spot);
            }}
            className={`rounded-full p-2.5 shadow-sm transition-all ${
              isFavorite
                ? 'scale-110 bg-[#D9A441] text-stone-950'
                : 'bg-white/85 text-[#11382E] hover:scale-110 hover:bg-[#D9A441] hover:text-stone-950'
            }`}
            title={tx('Favoris')}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Ville et note */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white">
          <span className="flex items-center gap-1.5 rounded-full bg-[#11382E]/85 px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm">
            <MapPin className="h-3 w-3 text-[#D9A441]" />
            {tx(spot.city)}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-[#11382E]/85 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
            <Star className="h-3 w-3 fill-[#D9A441] text-[#D9A441]" />
            {spot.rating}
            <span className="text-[10px] text-white/50">({spot.reviewCount})</span>
          </span>
        </div>
      </div>

      {/* Corps */}
      <div className="flex flex-1 flex-col justify-between space-y-3 p-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#D9A441]/12 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#B07A1E]">
              {tx(categoryInfo.name)}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-[#8A8578]">
              <Footprints className="h-3 w-3" />~{spot.estimatedDurationMinutes} min
            </span>
          </div>

          <h3 className="font-display text-lg leading-snug text-[#11382E] transition-colors group-hover:text-[#B07A1E]">
            {tx(spot.title)}
          </h3>

          <p className="line-clamp-2 text-xs leading-relaxed text-[#8A8578]">
            {tx(spot.subtitle || spot.description)}
          </p>
        </div>

        {/* Le secret */}
        <div className="line-clamp-2 rounded-xl border border-[#E7E2D8] bg-[#F6F3EE] p-3 text-[11px] leading-relaxed text-[#5C5548]">
          <span className="mb-1 flex items-center gap-1 font-bold text-[#B07A1E]">
            <Sparkles className="h-3 w-3" />
            {tx('Le secret')}
          </span>
          {tx(spot.secretAccessHint)}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-2 border-t border-[#EDE7DA] pt-3">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); openInGoogleMaps(spot); }}
              className="flex items-center gap-1.5 rounded-full bg-[#11382E] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b2a23]"
              title={tx("Ouvrir l'itinéraire dans Google Maps")}
            >
              <Navigation className="h-3.5 w-3.5 text-[#D9A441]" />
              {tx('Y aller')}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onAddToCalendar(spot); }}
              className="rounded-full border border-[#E7E2D8] bg-white p-2 text-[#B07A1E] transition-colors hover:border-[#D9A441] hover:bg-[#D9A441]/10"
              title={tx('Ajouter au calendrier de voyage')}
            >
              <CalendarPlus className="h-3.5 w-3.5" />
            </button>
            {spot.websiteUrl && (
              <a
                href={spot.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  fetch('/api/track/action', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type: 'external_link', detail: `Clic site externe: ${spot.title} → ${spot.websiteUrl}`, spotId: spot.id }),
                  }).catch(() => {});
                }}
                className="rounded-full border border-[#E7E2D8] bg-white p-2 text-[#B07A1E] transition-colors hover:border-[#D9A441] hover:bg-[#D9A441]/10"
                title={tx('Visiter le site')}
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-[#B07A1E]">
            <Eye className="h-3 w-3" />
            {tx('Détails')}
          </span>
        </div>
      </div>
    </div>
  );
};
