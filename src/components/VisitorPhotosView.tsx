import React, { useEffect, useMemo, useState } from 'react';
import {
  Camera, MapPin, ArrowRight, ImagePlus, Check,
  X, ChevronLeft, ChevronRight, User, MessageSquare,
} from 'lucide-react';
import { HiddenSpot, VisitorPhoto } from '../types';
import { mergedVisitorPhotos } from '../lib/visitorPhotos';
import { useLanguage } from '../i18n/LanguageContext';

interface VisitorPhotosViewProps {
  spots: HiddenSpot[];
  initialSpotId?: string | null;
  onAddPhoto?: (spotId?: string | null) => void;
  onExploreDestinations?: () => void;
}

const DESTINATIONS = [
  { label: 'Porte du Non-Retour', city: 'Ouidah', image: '/images/localized/ouidah-porte-non-retour-800.jpg' },
  { label: 'Cité lacustre', city: 'Ganvié', image: '/images/localized/ganvie-6b0090-800.jpg' },
  { label: 'Palais royaux', city: 'Abomey', image: '/images/localized/abomey-palais-800.jpg' },
  { label: 'Parc de la Pendjari', city: 'Natitingou', image: '/images/localized/savane-du-parc-national-de-la-pendjari-390588.webp' },
];

const POLAROID_POSITIONS = [
  'absolute right-0 top-0 z-20 w-32 rotate-6 bg-white p-1.5 shadow-xl sm:w-40',
  'absolute right-1 top-40 z-20 w-28 -rotate-6 bg-white p-1.5 shadow-xl sm:right-6 sm:w-36',
  'absolute bottom-0 right-6 z-20 w-28 rotate-3 bg-white p-1.5 shadow-xl sm:w-36',
  'absolute bottom-24 left-0 z-20 w-24 -rotate-6 bg-white p-1.5 shadow-xl sm:bottom-40 sm:left-0 sm:w-32',
];

const POLAROID_IMG_HEIGHTS = ['h-20 sm:h-24', 'h-16 sm:h-20', 'h-16 sm:h-20', 'h-14 sm:h-16'];

/** Appareil photo vintage argenté avec sa sangle noire. */
const VintageCamera: React.FC = () => (
  <svg viewBox="0 0 190 150" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="camBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F2F4F5" />
        <stop offset="45%" stopColor="#C7CDD1" />
        <stop offset="100%" stopColor="#8E979D" />
      </linearGradient>
      <linearGradient id="camLens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4A5A63" />
        <stop offset="55%" stopColor="#1B252B" />
        <stop offset="100%" stopColor="#0B1114" />
      </linearGradient>
    </defs>
    <path d="M32 22 C6 52 8 96 26 132" fill="none" stroke="#222" strokeWidth="9" strokeLinecap="round" />
    <path d="M158 20 C182 50 180 96 162 130" fill="none" stroke="#222" strokeWidth="9" strokeLinecap="round" />
    <rect x="30" y="42" width="130" height="82" rx="14" fill="url(#camBody)" stroke="#6F797F" strokeWidth="2" />
    <rect x="44" y="30" width="44" height="18" rx="5" fill="#B9C1C6" stroke="#6F797F" strokeWidth="2" />
    <rect x="112" y="34" width="26" height="12" rx="4" fill="#7C868C" />
    <rect x="40" y="52" width="34" height="16" rx="4" fill="#E8ECEE" stroke="#9AA3A8" />
    <circle cx="98" cy="84" r="34" fill="#7F8A90" stroke="#5C666C" strokeWidth="3" />
    <circle cx="98" cy="84" r="27" fill="url(#camLens)" />
    <circle cx="98" cy="84" r="16" fill="#2C6E86" opacity=".85" />
    <circle cx="92" cy="78" r="5" fill="#DFF4FB" opacity=".7" />
    <circle cx="148" cy="58" r="5" fill="#C9503F" />
  </svg>
);

/** Boussole métallique classique. */
const Compass: React.FC = () => (
  <svg viewBox="0 0 130 130" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="compMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F6F7F7" />
        <stop offset="50%" stopColor="#A9B2B7" />
        <stop offset="100%" stopColor="#6F797F" />
      </linearGradient>
    </defs>
    <circle cx="65" cy="65" r="60" fill="url(#compMetal)" stroke="#5C666C" strokeWidth="2" />
    <circle cx="65" cy="65" r="49" fill="#FDFBF5" stroke="#8E979D" strokeWidth="2" />
    <g fill="#222" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="13" textAnchor="middle">
      <text x="65" y="32">N</text>
      <text x="103" y="70">E</text>
      <text x="65" y="107">S</text>
      <text x="27" y="70">O</text>
    </g>
    <path d="M65 65 L54 34 L65 44 L76 34Z" fill="#C9503F" />
    <path d="M65 65 L54 96 L65 86 L76 96Z" fill="#4B5A61" />
    <circle cx="65" cy="65" r="5" fill="#222" />
  </svg>
);

/** Stylo noir et transparent. */
const Pen: React.FC = () => (
  <svg viewBox="0 0 220 34" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="penBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5B666C" stopOpacity=".85" />
        <stop offset="50%" stopColor="#222A2E" stopOpacity=".95" />
        <stop offset="100%" stopColor="#10161A" />
      </linearGradient>
    </defs>
    <g transform="rotate(-8 110 17)">
      <rect x="14" y="8" width="180" height="17" rx="8" fill="url(#penBody)" />
      <rect x="24" y="11" width="70" height="5" rx="2.5" fill="#FFFFFF" opacity=".18" />
      <path d="M194 8 L214 16.5 L194 25Z" fill="#C9D0D4" />
      <path d="M208 13.5 L216 16.5 L208 19.5Z" fill="#222" />
      <rect x="150" y="4" width="6" height="25" rx="3" fill="#2BB3C0" />
      <path d="M170 8 L170 25" stroke="#8E979D" strokeWidth="2" />
    </g>
  </svg>
);

/** Verre d'eau turquoise transparent. */
const WaterGlass: React.FC = () => (
  <svg viewBox="0 0 110 150" className="h-full w-full" aria-hidden="true">
    <defs>
      <linearGradient id="glassWater" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2BB3C0" stopOpacity=".35" />
        <stop offset="100%" stopColor="#2BB3C0" stopOpacity=".7" />
      </linearGradient>
    </defs>
    <path d="M18 26 H92 L82 132 Q80 142 68 142 H42 Q30 142 28 132Z" fill="#FFFFFF" opacity=".35" stroke="#7FC6E3" strokeWidth="2" />
    <path d="M25 70 H85 L80 130 Q78 138 68 138 H42 Q32 138 30 130Z" fill="url(#glassWater)" />
    <path d="M22 30 H88" stroke="#FFFFFF" strokeWidth="3" opacity=".7" />
    <path d="M34 80 C40 100 34 118 40 132" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity=".45" />
  </svg>
);

/**
 * Page Souvenirs : composition « préparation de voyage » intégrant les vraies
 * photos partagées par les voyageurs, avec filtre et lightbox.
 */
export const VisitorPhotosView: React.FC<VisitorPhotosViewProps> = ({
  spots,
  initialSpotId,
  onAddPhoto,
  onExploreDestinations,
}) => {
  const { tx } = useLanguage();
  const [photos, setPhotos] = useState<VisitorPhoto[]>([]);
  const [filterSpotId, setFilterSpotId] = useState<string | null>(initialSpotId || null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setFilterSpotId(initialSpotId || null);
  }, [initialSpotId]);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/visitor-photos');
        const data = await res.json();
        if (!cancelled) setPhotos(mergedVisitorPhotos(data.photos || []));
      } catch {
        if (!cancelled) setPhotos([]);
      }
      if (!cancelled) setLoading(false);
    };
    load();
    return () => { cancelled = true; };
  }, []);

  const spotName = (id: string) => tx(spots.find((s) => s.id === id)?.title || 'Lieu secret');
  const spotCity = (id: string) => tx(spots.find((s) => s.id === id)?.city || 'Bénin');

  const filtered = useMemo(
    () => (filterSpotId ? photos.filter((p) => p.spotId === filterSpotId) : photos),
    [photos, filterSpotId]
  );

  const photoSpots = useMemo(
    () => spots.filter((s) => photos.some((p) => p.spotId === s.id)),
    [spots, photos]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? i : (i + 1) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex === null, filtered.length]);

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;
  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="relative min-h-full overflow-hidden bg-[#F6F3EE]">
      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-6 lg:py-20">
        {/* Partie gauche : texte */}
        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B07A1E] shadow-sm backdrop-blur">
            <Camera className="h-3.5 w-3.5" />
            {tx('Carnet de voyage')}
          </span>

          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-[#222222] sm:text-5xl lg:text-6xl">
            {tx('Explorez les merveilles du')}{' '}
            <span className="text-[#B07A1E]">{tx('Bénin')}</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#222222]/70 sm:text-base">
            {tx('Préparez votre voyage, collectionnez vos souvenirs. Des palais royaux d’Abomey à la cité lacustre de Ganvié, chaque étape mérite sa place dans votre carnet.')}
          </p>

          {!loading && photos.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <select
                value={filterSpotId || ''}
                onChange={(e) => { setFilterSpotId(e.target.value || null); setLightboxIndex(null); }}
                className="cursor-pointer rounded-full border border-[#222222]/15 bg-white/90 px-4 py-2 text-xs font-semibold text-[#222222]/75 shadow-sm backdrop-blur focus:border-[#D9A441] focus:outline-none"
              >
                <option value="">{tx('Tous les lieux')} ({photos.length})</option>
                {photoSpots.map((s) => (
                  <option key={s.id} value={s.id}>{tx(s.title)}</option>
                ))}
              </select>
              <span className="text-[11px] font-semibold text-[#222222]/55">
                {filtered.length} {filtered.length > 1 ? tx('souvenirs') : tx('souvenir')}
              </span>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreDestinations}
              className="group inline-flex items-center gap-2 rounded-full bg-[#D9A441] px-6 py-3 text-xs font-bold uppercase tracking-wider text-stone-950 shadow-lg shadow-[#D9A441]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c89433] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#11382E]"
            >
              {tx('Découvrir les destinations')}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => { setLightboxIndex(null); onAddPhoto?.(filterSpotId); }}
              className="inline-flex items-center gap-2 rounded-full border border-[#222222]/20 bg-white/80 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#222222] backdrop-blur transition-colors hover:border-[#D9A441] hover:text-[#B07A1E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
            >
              <ImagePlus className="h-4 w-4" />
              {tx('Ajouter ma photo')}
            </button>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-wider text-[#222222]/55">
            <span>{tx('Appareil photo')}</span>
            <span>{tx('Carnet')}</span>
            <span>{tx('Boussole')}</span>
            <span>{tx('Escales')}</span>
          </div>
        </div>

        {/* Partie droite : composition sur la carte */}
        <div className="relative mx-auto h-[520px] w-full max-w-[640px] sm:h-[600px]">
          <div className="absolute left-0 top-2 z-20 h-24 w-32 -rotate-12 drop-shadow-xl sm:left-2 sm:h-32 sm:w-44">
            <VintageCamera />
          </div>

          <div className="absolute bottom-16 left-2 z-20 h-24 w-24 rotate-12 drop-shadow-xl sm:bottom-20 sm:left-4 sm:h-32 sm:w-32">
            <Compass />
          </div>

          <div className="absolute right-0 top-24 z-10 hidden h-36 w-24 drop-shadow-xl sm:block">
            <WaterGlass />
          </div>

          <div className="absolute bottom-8 right-2 z-20 hidden h-8 w-44 rotate-[-12deg] drop-shadow-lg sm:block">
            <Pen />
          </div>

          {/* Petite carte papier sous le carnet */}
          <div
            className="absolute left-1/2 top-1/2 z-[15] w-[88%] max-w-[430px] -translate-x-1/2 -translate-y-1/2 rotate-[3deg] bg-white p-2 shadow-xl shadow-[#222222]/15 ring-1 ring-black/10"
            aria-hidden="true"
          >
            <div className="aspect-[1200/715] w-full bg-cover bg-center" style={{ backgroundImage: 'url(/images/carte-du-monde.gif)' }} />
          </div>

          {/* Carnet central */}
          <div className="absolute left-1/2 top-1/2 z-30 w-[75%] max-w-[380px] -translate-x-1/2 -translate-y-1/2 rotate-[-3deg]">
            <div className="relative rounded-sm bg-white px-6 py-7 shadow-2xl shadow-[#222222]/25 ring-1 ring-black/5 sm:px-8 sm:py-9">
              <div className="absolute -left-3 top-5 bottom-5 flex flex-col justify-between">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className="block h-2.5 w-5 rounded-full bg-gradient-to-r from-[#8E979D] to-[#E8ECEE] shadow-sm" />
                ))}
              </div>
              <div className="border-l-2 border-dashed border-[#D9A441]/40 pl-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B07A1E]">
                  {tx('Mon carnet')}
                </p>
                <h2 className="mt-2 font-display text-2xl leading-tight text-[#222222]">
                  {tx('Mes escales au Bénin')}
                </h2>
                <div className="mt-5 space-y-3">
                  {DESTINATIONS.map((d) => (
                    <div key={d.city} className="flex items-center gap-2 border-b border-dashed border-[#222222]/10 pb-2">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D9A441]/15 text-[#B07A1E]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-xs font-semibold text-[#222222]/75">{tx(d.label)}</span>
                      <span className="ml-auto text-[10px] text-[#222222]/45">{tx(d.city)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-2 text-[10px] text-[#222222]/45">
                  <MapPin className="h-3.5 w-3.5 text-[#B07A1E]" />
                  {loading ? tx('Chargement des souvenirs…') : `${filtered.length} ${filtered.length > 1 ? tx('souvenirs partagés') : tx('souvenir partagé')}`}
                </div>
              </div>
            </div>
          </div>

          {/* Polaroids : photos des voyageurs si disponibles, sinon escales */}
          {DESTINATIONS.map((d, i) => {
            const photo = filtered[i];
            return (
              <div key={d.city} className={POLAROID_POSITIONS[i]}>
                {photo ? (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                    aria-label={`${tx('Agrandir le souvenir de')} ${photo.visitorName}`}
                  >
                    <div className={`relative overflow-hidden bg-stone-200 ${POLAROID_IMG_HEIGHTS[i]}`}>
                      <img
                        src={photo.imageUrl}
                        alt={`${tx('Souvenir de')} ${photo.visitorName}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                      />
                      {i === 3 && filtered.length > 4 && (
                        <span className="absolute bottom-1 right-1 rounded-full bg-[#11382E]/85 px-2 py-0.5 text-[9px] font-bold text-white">
                          +{filtered.length - 4}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-center text-[9px] font-bold uppercase tracking-wide text-[#222222]/70">
                      {photo.visitorName}
                    </p>
                  </button>
                ) : (
                  <>
                    <img src={d.image} alt={tx(d.label)} className={`w-full object-cover ${POLAROID_IMG_HEIGHTS[i]}`} />
                    <p className="mt-1 text-center text-[9px] font-bold uppercase tracking-wide text-[#222222]/70">{tx(d.city)}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {current && (
        <div className="fixed inset-0 z-[900] flex flex-col bg-black/95" onClick={() => setLightboxIndex(null)}>
          <div className="flex items-center justify-between px-5 py-4">
            <p className="truncate font-display text-sm text-white">{spotName(current.spotId)}</p>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs font-bold text-stone-400">
                {lightboxIndex! + 1} / {filtered.length}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
                className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                aria-label={tx('Fermer')}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightboxIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length))}
              className="absolute left-3 rounded-full bg-black/50 p-2.5 text-white transition-colors hover:bg-[#D9A441] sm:left-5"
              aria-label={tx('Photo précédente')}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <img
              src={current.imageUrl}
              alt={`${tx('Souvenir de')} ${current.visitorName}`}
              className="max-h-[65vh] max-w-full rounded-2xl object-contain"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
            <button
              onClick={() => setLightboxIndex((i) => (i === null ? i : (i + 1) % filtered.length))}
              className="absolute right-3 rounded-full bg-black/50 p-2.5 text-white transition-colors hover:bg-[#D9A441] sm:right-5"
              aria-label={tx('Photo suivante')}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-5" onClick={(e) => e.stopPropagation()}>
            <span className="flex items-center gap-2 text-sm text-stone-300">
              <User className="h-4 w-4 text-[#B07A1E]" />{current.visitorName}
            </span>
            <span className="flex items-center gap-2 text-sm text-stone-300">
              <MapPin className="h-4 w-4 text-[#B07A1E]" />
              {spotName(current.spotId)} · {spotCity(current.spotId)}
            </span>
            <span className="text-sm text-stone-500">{formatDate(current.createdAt)}</span>
            <button
              type="button"
              onClick={() => { setLightboxIndex(null); onAddPhoto?.(current.spotId); }}
              className="flex items-center gap-2 rounded-full bg-[#D9A441] px-5 py-2 text-sm font-bold text-stone-950 transition-colors hover:bg-[#c89433]"
            >
              <ImagePlus className="h-4 w-4" />
              {tx('Partager le mien')}
            </button>
          </div>

          {current.message && (
            <p className="flex items-center justify-center gap-2 px-6 pb-4 text-center text-xs text-stone-300">
              <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#B07A1E]" />
              {tx(current.message)}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
