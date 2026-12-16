import React, { useEffect, useMemo, useRef, useState } from 'react';
import { HiddenSpot, VisitorPhoto } from '../types';
import {
  CATEGORY_LABELS,
  INITIAL_HIDDEN_SPOTS,
  SECRET_LEVEL_LABELS,
} from '../data/hiddenSpots';
import { OptimizedImage } from './OptimizedImage';
import {
  X,
  MapPin,
  CalendarPlus,
  Bookmark,
  Navigation,
  Camera,
  ImagePlus,
  Clock3,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { openInGoogleMaps } from '../lib/googleMaps';
import { loadLocalPhotos } from '../lib/visitorPhotos';
import { useLanguage } from '../i18n/LanguageContext';

interface SpotDetailModalProps {
  spot: HiddenSpot | null;
  allSpots?: HiddenSpot[];
  onOpenSpot?: (spot: HiddenSpot) => void;
  onClose: () => void;
  /** `page` reproduit une page destination du portail officiel, sans surcouche modale. */
  mode?: 'modal' | 'page';
  /** Visuel choisi depuis une carte (ex. « Où aller ») : prioritaire dans le hero. */
  heroImage?: string;
  /** Autres visuels de la même rangée (les villes voisines), pour le défilement auto. */
  carouselImages?: string[];
  onBack?: () => void;
  /** Action du bouton « Réserver » du hero. */
  onBook?: () => void;
  onAddToCalendar: (spot: HiddenSpot) => void;
  onToggleFavorite: (spot: HiddenSpot) => void;
  onAddPhoto?: (spot: HiddenSpot) => void;
  onViewAllPhotos?: (spot: HiddenSpot) => void;
  isFavorite: boolean;
}

const CROWD_LABELS: Record<HiddenSpot['crowdLevel'], string> = {
  faible: 'Faible',
  modéré: 'Modérée',
  élevé: 'Forte',
};

const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} h ${rest}` : `${hours} h`;
};

/** Fiche lieu éditoriale, inspirée des pages destination du portail officiel. */
export const SpotDetailModal: React.FC<SpotDetailModalProps> = ({
  spot,
  allSpots = INITIAL_HIDDEN_SPOTS,
  onOpenSpot,
  onClose,
  onAddToCalendar,
  onToggleFavorite,
  onAddPhoto,
  onViewAllPhotos,
  isFavorite,
  mode = 'modal',
  heroImage,
  carouselImages,
  onBack,
  onBook,
}) => {
  const { tx } = useLanguage();
  const [visitorPhotos, setVisitorPhotos] = useState<VisitorPhoto[]>([]);
  const [slide, setSlide] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!spot) {
      setVisitorPhotos([]);
      return;
    }
    let cancelled = false;
    fetch(`/api/visitor-photos?spotId=${encodeURIComponent(spot.id)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          const local = loadLocalPhotos().filter((p) => p.spotId === spot.id);
          const serverIds = new Set((data.photos || []).map((p: VisitorPhoto) => p.id));
          setVisitorPhotos([...local.filter((p) => !serverIds.has(p.id)), ...(data.photos || [])]);
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [spot?.id]);

  useEffect(() => {
    if (!spot || mode !== 'modal') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [spot?.id, onClose, mode]);

  const related = useMemo(() => {
    if (!spot) return { nearby: [] as HiddenSpot[], more: [] as HiddenSpot[] };
    const nearby = allSpots
      .filter((item) => item.id !== spot.id && item.city === spot.city)
      .slice(0, 3);
    const more = allSpots
      .filter((item) => item.id !== spot.id && item.city !== spot.city && item.category === spot.category)
      .slice(0, 3);
    return { nearby, more };
  }, [spot?.id, allSpots]);

  /** Photos du lieu uniquement : le visuel cliqué puis sa propre galerie. */
  const heroImages = useMemo(() => {
    if (!spot) return [] as string[];
    const ownGallery = spot.galleryImages ?? [];
    const sources = heroImage
      ? [heroImage, ...(carouselImages ?? []), ...ownGallery]
      : [spot.imageUrl, ...ownGallery];
    return Array.from(new Set(sources.filter((src): src is string => Boolean(src))));
  }, [spot?.id, spot?.imageUrl, spot?.galleryImages, heroImage, carouselImages]);

  const heroCount = heroImages.length;

  /** Repart du visuel cliqué à chaque nouvelle fiche. */
  useEffect(() => {
    setSlide(0);
  }, [spot?.id, heroImage]);

  /** Défilement automatique du hero : les autres villes passent d'elles-mêmes. */
  useEffect(() => {
    if (mode !== 'page' || heroCount < 2) return undefined;
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setSlide((value) => (value + 1) % heroCount);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [mode, heroCount, spot?.id, heroImage]);

  if (!spot) return null;

  const categoryInfo = CATEGORY_LABELS[spot.category] || {
    name: tx('Lieu secret'),
    color: 'text-stone-700',
    bg: 'bg-stone-100',
  };
  const secretInfo = SECRET_LEVEL_LABELS[spot.secretLevel] || {
    label: tx('Lieu caché'),
    badgeClass: '',
  };

  const fullText = tx(spot.description || spot.subtitle || '');
  const bbox = [
    spot.coordinates.lng - 0.01,
    spot.coordinates.lat - 0.007,
    spot.coordinates.lng + 0.01,
    spot.coordinates.lat + 0.007,
  ].join(',');
  const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${encodeURIComponent(`${spot.coordinates.lat},${spot.coordinates.lng}`)}`;
  const leave = () => (mode === 'page' ? onBack?.() : onClose());

  const scrollToSection = (id: string) => {
    const element = contentRef.current?.querySelector(`#${id}`);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderRelatedCard = (item: HiddenSpot) => (
    <button
      key={item.id}
      type="button"
      onClick={() => onOpenSpot?.(item)}
      className="group overflow-hidden rounded-2xl border border-stone-200 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A441]/60 hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden bg-stone-200">
        <OptimizedImage
          src={item.imageUrl}
          alt={tx(item.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-1.5 p-4">
        <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#B07A1E]">
          {tx(item.city)}
        </span>
        <h4 className="font-display text-base font-bold leading-snug text-[#11382E]">
          {tx(item.title)}
        </h4>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8A8578] transition-colors group-hover:text-[#B07A1E]">
          {tx('Voir la fiche')}
          <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </button>
  );

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 py-2.5 last:border-0">
      <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-[#F2CE86]/80">
        {label}
      </span>
      <span className="text-right text-xs leading-relaxed text-stone-100">{value}</span>
    </div>
  );

  return (
    <div
      className={
        mode === 'page'
          ? 'min-h-screen bg-[#F6F3EE]'
          : 'fixed inset-0 z-[650] overflow-y-auto bg-[#07130f]/90 backdrop-blur-md'
      }
      role={mode === 'page' ? undefined : 'dialog'}
      aria-modal={mode === 'page' ? undefined : true}
      aria-label={tx(spot.title)}
    >
      <div
        className={
          mode === 'page'
            ? 'mx-auto w-full bg-[#F6F3EE]'
            : 'mx-auto min-h-full w-full max-w-6xl bg-[#F6F3EE] shadow-2xl sm:my-6 sm:rounded-[28px] sm:overflow-hidden'
        }
      >
        {/* Hero */}
        {mode === 'page' ? (
          <DestinationHero
            spot={spot}
            images={heroImages}
            slide={slide}
            categoryLabel={`${tx(spot.city).toUpperCase()} — ${tx(categoryInfo.name).toUpperCase()}`}
            title={tx(spot.title)}
            description={tx(
              spot.subtitle ||
                `${(spot.description || '').split('\n\n')[0].slice(0, 190)}…`
            )}
            onPrevious={() => setSlide((value) => (value - 1 + heroImages.length) % heroImages.length)}
            onNext={() => setSlide((value) => (value + 1) % heroImages.length)}
            onSelectImage={(offset) =>
              setSlide((value) => (value + offset) % Math.max(heroImages.length, 1))
            }
            onPrepare={() => scrollToSection('spot-detail-visit')}
            onLocate={() => scrollToSection('spot-detail-location')}
            onBook={onBook}
            onFavorite={() => onToggleFavorite(spot)}
            isFavorite={isFavorite}
          />
        ) : (
          <div className="relative h-[42vh] min-h-[280px] bg-stone-900 sm:h-[430px]">
            <OptimizedImage
              src={spot.imageUrl}
              alt={tx(spot.title)}
              className="h-full w-full object-cover"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07130f]/95 via-[#07130f]/35 to-[#07130f]/20" />

            <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-md px-2.5 py-1 text-[10px] font-bold ${categoryInfo.bg} ${categoryInfo.color}`}>
                  {tx(categoryInfo.name)}
                </span>
                <span className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
                  {tx(spot.city)}{spot.region ? ` · ${tx(spot.region)}` : ''}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(spot)}
                  className={`rounded-full p-2.5 backdrop-blur-md transition-all duration-200 ${
                    isFavorite
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                      : 'bg-black/40 text-stone-200 hover:bg-black/60 hover:text-white'
                  }`}
                  title={tx('Favoris')}
                >
                  <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={leave}
                  className="rounded-full bg-black/40 p-2.5 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/60"
                  title={tx('Fermer')}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-5 pb-6 sm:px-9 sm:pb-9">
              <div className="mb-2 flex items-center gap-2 text-xs text-[#F2CE86]">
                <Star className="h-3.5 w-3.5 fill-current" />
                <span className="font-bold">{spot.rating.toFixed(1)}</span>
                <span className="text-white/60">({spot.reviewCount})</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-5xl">
                {tx(spot.title)}
              </h2>
              {spot.subtitle && (
                <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">{tx(spot.subtitle)}</p>
              )}
            </div>
          </div>
        )}

        {/* Contenu */}
        <div
          ref={contentRef}
          className={mode === 'page' ? '' : 'sm:max-h-[calc(100vh-120px)] sm:overflow-y-auto'}
        >
          {/* Navigation rapide */}
          <div className="sticky top-0 z-20 flex flex-wrap items-center justify-center gap-2 border-b border-stone-200 bg-[#F6F3EE]/95 px-4 py-3 backdrop-blur-md sm:justify-start sm:px-9">
            <button
              type="button"
              onClick={() => scrollToSection('spot-detail-visit')}
              className="rounded-full bg-[#11382E] px-4 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#0b2a21]"
            >
              {tx('Préparer ma visite')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('spot-detail-location')}
              className="rounded-full border border-stone-300 px-4 py-2 text-[11px] font-bold text-[#11382E] transition-colors hover:border-[#D9A441] hover:bg-white"
            >
              {tx('Localisation')}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('spot-detail-memories')}
              className="rounded-full border border-stone-300 px-4 py-2 text-[11px] font-bold text-[#11382E] transition-colors hover:border-[#D9A441] hover:bg-white"
            >
              {tx('Souvenirs')}
            </button>
          </div>

          <div className="grid gap-8 px-5 py-8 sm:px-9 sm:py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* Colonne principale */}
            <div id="spot-detail-visit" className="space-y-8 scroll-mt-20">
              <section className="space-y-4">
                <h3 className="flex items-center gap-2 font-display text-xl font-extrabold text-[#11382E]">
                  <span className="h-5 w-1 rounded-full bg-[#D9A441]" />
                  {tx('À propos de ce lieu')}
                </h3>
                {spot.subtitle && spot.subtitle !== spot.description && (
                  <p className="text-base font-semibold leading-relaxed text-[#11382E]">
                    {tx(spot.subtitle)}
                  </p>
                )}
                <p className="whitespace-pre-line text-sm leading-7 text-stone-700 sm:text-base">
                  {fullText}
                </p>
              </section>

              <section className="rounded-2xl border border-[#D9A441]/35 bg-white/75 p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D9A441]/15 text-[#B07A1E]">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-[#11382E]">
                    {tx('La visite')}
                  </h3>
                </div>
                <p className="text-sm leading-7 text-stone-700">
                  {tx(spot.secretAccessHint || spot.bestTimeToVisit || spot.subtitle)}
                </p>
                {spot.bestTimeToVisit && spot.bestTimeToVisit !== spot.secretAccessHint && (
                  <p className="mt-4 flex items-start gap-2 border-t border-stone-200 pt-4 text-xs text-stone-600">
                    <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B07A1E]" />
                    <span>
                      <strong className="font-bold text-[#11382E]">{tx('Meilleur moment')} :</strong>{' '}
                      {tx(spot.bestTimeToVisit)}
                    </span>
                  </p>
                )}
              </section>

              {spot.tags.length > 0 && (
                <section className="flex flex-wrap gap-2">
                  {spot.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-stone-600"
                    >
                      {tx(tag)}
                    </span>
                  ))}
                </section>
              )}
            </div>

            {/* Colonne latérale */}
            <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
              <div className="rounded-2xl bg-[#11382E] p-5 text-white shadow-lg">
                <h3 className="mb-3 font-display text-base font-extrabold text-[#F2CE86]">
                  {tx('Conditions d’accès')}
                </h3>
                <InfoRow label={tx('Quand s’y rendre')} value={tx(spot.bestTimeToVisit)} />
                <InfoRow label={tx('Durée conseillée')} value={formatDuration(spot.estimatedDurationMinutes)} />
                <InfoRow label={tx('Niveau de secret')} value={tx(secretInfo.label)} />
                <InfoRow label={tx('Affluence')} value={tx(CROWD_LABELS[spot.crowdLevel])} />
              </div>

              <div id="spot-detail-location" className="overflow-hidden rounded-2xl border border-stone-200 bg-white scroll-mt-20">
                <iframe
                  title={`${tx('Localisation')} — ${tx(spot.title)}`}
                  src={mapEmbedUrl}
                  className="h-44 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="space-y-3 p-5">
                  <div className="flex items-start gap-2 text-xs text-stone-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B07A1E]" />
                    <span>{tx(spot.address)}</span>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-stone-400">
                    {tx('Coordonnées')} : {spot.coordinates.lat.toFixed(5)}, {spot.coordinates.lng.toFixed(5)}
                  </p>
                  <button
                    type="button"
                    onClick={() => { openInGoogleMaps(spot); if (mode === 'modal') leave(); }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700"
                  >
                    <Navigation className="h-4 w-4" />
                    {tx('Itinéraire')}
                  </button>
                </div>
              </div>

              {spot.websiteUrl && (
                <a
                  href={spot.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-bold text-[#11382E] transition-colors hover:border-[#D9A441]"
                >
                  {tx('Visiter le site')}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </aside>
          </div>

          {/* Souvenirs */}
          <section id="spot-detail-memories" className="border-t border-stone-200 bg-white/60 px-5 py-8 sm:px-9 scroll-mt-16">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#11382E]">
                <Camera className="h-4 w-4 text-[#B07A1E]" />
                {tx('Souvenirs des visiteurs')}
                {visitorPhotos.length > 0 && (
                  <span className="text-xs font-normal text-stone-400">({visitorPhotos.length})</span>
                )}
              </h3>
              <button
                type="button"
                onClick={() => onAddPhoto?.(spot)}
                className="flex items-center gap-1.5 rounded-xl border border-[#D9A441]/40 bg-[#D9A441]/10 px-3 py-1.5 text-[11px] font-bold text-[#8A5E12] transition-colors hover:bg-[#D9A441]/20"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                {tx('Ajouter ma photo')}
              </button>
            </div>

            {visitorPhotos.length === 0 ? (
              <p className="rounded-2xl border border-stone-200 bg-white p-4 text-center text-xs text-stone-500">
                {tx('Soyez le premier explorateur à partager sa photo ici !')}
              </p>
            ) : (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {visitorPhotos.slice(0, 10).map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onViewAllPhotos?.(spot)}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-stone-200 transition-colors hover:border-[#D9A441]"
                    title={`${photo.visitorName} — ${new Date(photo.createdAt).toLocaleDateString('fr-FR')}`}
                  >
                    <img
                      src={photo.imageUrl}
                      alt={`${tx('Souvenir de')} ${photo.visitorName}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      onError={(event) => { (event.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                  </button>
                ))}
                {visitorPhotos.length > 10 && (
                  <button
                    type="button"
                    onClick={() => onViewAllPhotos?.(spot)}
                    className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#11382E] text-white"
                  >
                    <span className="text-base font-black">+{visitorPhotos.length - 10}</span>
                    <span className="text-[9px] font-semibold text-stone-400">{tx('Voir tout')}</span>
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Lieux liés */}
          {related.nearby.length > 0 && (
            <section className="px-5 py-8 sm:px-9">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-extrabold text-[#11382E]">
                <MapPin className="h-4 w-4 text-[#B07A1E]" />
                {tx('Dans les environs')}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.nearby.map(renderRelatedCard)}
              </div>
            </section>
          )}

          {related.more.length > 0 && (
            <section className="border-t border-stone-200 px-5 py-8 sm:px-9">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-extrabold text-[#11382E]">
                <CompassIcon />
                {tx('À voir aussi')}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.more.map(renderRelatedCard)}
              </div>
            </section>
          )}

          {/* Actions finales */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-stone-200 bg-white px-5 py-5 sm:px-9">
            <button
              type="button"
              onClick={() => { openInGoogleMaps(spot); if (mode === 'modal') leave(); }}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700"
            >
              <Navigation className="h-4 w-4" />
              {tx('Y aller')}
            </button>
            <button
              type="button"
              onClick={() => { onAddToCalendar(spot); if (mode === 'modal') leave(); }}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#D9A441] px-5 py-2.5 text-xs font-bold text-stone-950 transition-colors hover:bg-[#c89433]"
            >
              <CalendarPlus className="h-4 w-4" />
              {tx('Ajouter au calendrier')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CompassIcon: React.FC = () => (
  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D9A441]/15 text-[#B07A1E]">
    <ArrowRight className="h-3 w-3 rotate-[-35deg]" />
  </span>
);

type DestinationHeroProps = {
  spot: HiddenSpot;
  images: string[];
  /** Index de la photo affichée en fond. */
  slide: number;
  categoryLabel: string;
  title: string;
  description: string;
  onPrevious: () => void;
  onNext: () => void;
  /** Clic sur une vignette : la faire passer au premier plan. */
  onSelectImage: (offset: number) => void;
  onPrepare: () => void;
  onLocate: () => void;
  onBook?: () => void;
  onFavorite: () => void;
  isFavorite: boolean;
};

/** Hero plein écran façon page destination du portail officiel. */
const DestinationHero: React.FC<DestinationHeroProps> = ({
  spot,
  images,
  slide,
  categoryLabel,
  title,
  description,
  onPrevious,
  onNext,
  onSelectImage,
  onPrepare,
  onLocate,
  onBook,
  onFavorite,
  isFavorite,
}) => {
  const { tx } = useLanguage();
  const count = Math.max(images.length, 1);
  const current = images[slide % count] || spot.imageUrl;
  /** Trois vignettes max, en commençant par la photo affichée. */
  const visible = Array.from({ length: Math.min(3, count) }, (_, offset) => ({
    src: images[(slide + offset) % count] || spot.imageUrl,
    offset,
  }));
  const gridClass =
    visible.length === 1 ? 'grid-cols-1' : visible.length === 2 ? 'grid-cols-2' : 'grid-cols-3';

  return (
    <div className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#07130f]">
      <OptimizedImage
        src={current}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#07130f]/80 via-[#07130f]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#07130f]/70 to-transparent" />

      <div className="relative mx-auto flex h-full max-w-7xl items-center gap-10 px-6 pt-20 sm:px-10 lg:px-16">
        <div className="max-w-[720px] flex-1 text-white">
          <div className="mb-3 flex flex-col gap-0.5 text-[#FFD400]" aria-hidden="true">
            <span className="text-xs leading-none">▼</span>
            <span className="text-xs leading-none">▼</span>
            <span className="text-xs leading-none">▼</span>
          </div>
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFD400] sm:text-sm">
            {categoryLabel}
          </p>
          <h1 className="font-display text-[clamp(3rem,7vw,88px)] font-extrabold leading-none text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)]">
            {title}
          </h1>
          <p className="mt-6 max-w-[700px] text-lg leading-[1.5] text-white/90 sm:text-[22px]">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onPrepare}
              className="rounded-full bg-[#FFD400] px-8 py-5 text-sm font-bold text-black transition-colors hover:bg-[#ffdd33] sm:px-9"
            >
              {tx('Préparer ma visite')} →
            </button>
            <button
              type="button"
              onClick={onLocate}
              className="rounded-full border border-white/40 bg-white/10 px-8 py-5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:px-9"
            >
              {tx('Voir la localisation')} →
            </button>
          </div>
        </div>

        <div className={`hidden shrink-0 gap-3 lg:grid ${gridClass}`}>
          {visible.map(({ src, offset }) => (
            <button
              key={`${src}-${offset}`}
              type="button"
              onClick={() => onSelectImage(offset)}
              title={`${title} — ${offset + 1}`}
              aria-label={`${title} — ${tx('Afficher ce visuel')}`}
              aria-current={offset === 0 ? 'true' : undefined}
              className={`group h-[240px] w-[180px] overflow-hidden rounded-[30px] border bg-white/10 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                offset === 0 ? 'border-[#FFD400]/80' : 'border-white/20'
              }`}
            >
              <OptimizedImage
                src={src}
                alt={`${title} — ${offset + 1}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={onPrevious}
            aria-label={tx('Précédent')}
            className="grid h-[60px] w-[60px] place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label={tx('Suivant')}
            className="grid h-[60px] w-[60px] place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/30"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}

      <div className="absolute bottom-8 right-8 flex items-center gap-3">
        <button
          type="button"
          onClick={onFavorite}
          title={tx('Favoris')}
          className={`grid h-11 w-11 place-items-center rounded-full backdrop-blur-md transition-colors ${
            isFavorite ? 'bg-rose-500 text-white' : 'bg-white/15 text-white hover:bg-white/30'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
        <button
          type="button"
          onClick={onBook}
          className="rounded-full bg-[#FFD400] px-10 py-[18px] text-sm font-bold text-black transition-colors hover:bg-[#ffdd33]"
        >
          {tx('Réserver')} ➜
        </button>
      </div>
    </div>
  );
};
