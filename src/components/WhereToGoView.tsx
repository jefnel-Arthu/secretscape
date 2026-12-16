import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Compass, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';
import { CARD_GALLERIES, SPOT_GALLERIES } from '../data/spotGalleries';

interface WhereToGoViewProps {
  /** Ouvre la fiche détaillée d'un lieu avec le visuel cliqué et le carrousel des autres villes. */
  onOpenSpot: (spotId: string, image?: string, carousel?: string[]) => void;
}

export type WhereToGoCard = {
  key: string;
  title: string;
  image: string;
  target: string;
  /** Autres photos du même lieu, pour le carrousel de la fiche. */
  gallery?: string[];
};

/** Expériences mises en avant dans la colonne de gauche. */
export const INSPIRATION_CARDS: WhereToGoCard[] = [
  {
    key: 'ganvie',
    title: 'Ganvié',
    image: '/images/localized/ganvie-6b0090.jpg',
    target: 'spot-ganvie-1',
  },
  {
    key: 'arene-ouidah',
    title: 'L’Arène de Ouidah',
    image: '/images/localized/arene-ouidah.jpg',
    target: 'spot-ouidah-arene',
  },
  {
    key: 'amazone',
    title: 'L’Esplanade de l’Amazone',
    image: '/images/gallery/plage-amazone.jpg',
    target: 'spot-amazone-esplanade',
  },
  {
    key: 'bouche-roy',
    title: 'La Bouche du Roy',
    image: '/images/localized/spot-grandpopo-bouche-3f6adc.jpg',
    target: 'spot-grandpopo-bouche',
  },
  {
    key: 'kpasse',
    title: 'La Forêt sacrée de Kpassè',
    image: '/images/localized/kpasse-foret.jpg',
    target: 'spot-ouidah-kpasse',
  },
  {
    key: 'mosquee',
    title: 'La Grande Mosquée afro-brésilienne de Porto-Novo',
    image: '/images/localized/porto-novo-mosquee.jpg',
    target: 'spot-portonovo-mosquee',
  },
  {
    key: 'porte',
    title: 'La Porte du Non-Retour',
    image: '/images/localized/spot-ouidah-porte-7b413a.jpg',
    target: 'spot-ouidah-porte',
  },
  {
    key: 'riviere',
    title: 'La Rivière Noire',
    image: '/images/localized/spot-riviere-noire-cotonou-13f64a-800.jpg',
    target: 'spot-riviere-noire-cotonou',
  },
  {
    key: 'captifs',
    title: 'La Route des Captifs',
    image: '/images/localized/gallery-captifs-1.jpg',
    target: 'spot-ouidah-route-captifs',
  },
].map((card) => ({
  ...card,
  gallery: (SPOT_GALLERIES[card.target] ?? []).slice(1),
}));

/** Villes proposées dans la colonne de droite. */
export const CITY_CARDS: WhereToGoCard[] = [
  {
    key: 'cotonou',
    title: 'Cotonou',
    image: '/images/localized/cotonou-15460d.jpg',
    target: 'spot-cotonou-zinsou',
  },
  {
    key: 'ouidah',
    title: 'Ouidah',
    image: '/images/gallery/ouidah-rond-point.jpg',
    target: 'spot-ouidah-porte',
  },
  {
    key: 'porto-novo',
    title: 'Porto-Novo',
    image: '/images/localized/porto-novo-mosquee.jpg',
    target: 'spot-portonovo-mosquee',
  },
  {
    key: 'so-ava',
    title: 'Sô-Ava (Ganvié)',
    image: '/images/localized/ganvie-5096cd.jpg',
    target: 'spot-ganvie-1',
  },
  {
    key: 'grand-popo',
    title: 'Grand-Popo',
    image: '/images/localized/grand-popo-3a6ca6.jpg',
    target: 'spot-grandpopo-bouche',
  },
  {
    key: 'abomey',
    title: 'Abomey',
    image: '/images/localized/abomey-palais.jpg',
    target: 'spot-abomey-1',
  },
  {
    key: 'dassa',
    title: 'Dassa-Zoumè',
    image: '/images/localized/dassa-collines.jpg',
    target: 'spot-dassa-1',
  },
  {
    key: 'natitingou',
    title: 'Natitingou',
    image: '/images/localized/savane-du-parc-national-de-la-pendjari-390588.jpg',
    target: 'spot-kota',
  },
].map((card) => ({
  ...card,
  gallery: (CARD_GALLERIES[card.key] ?? []).slice(1),
}));

/** Intervalle entre deux glissements automatiques des carrousels. */
const AUTO_SCROLL_DELAY = 3800;
/** Pause après une interaction manuelle (molette, glissement au doigt). */
const MANUAL_PAUSE = 6000;

/** Vue « Où aller » : panneau éditorial à deux colonnes, façon portail officiel. */
export const WhereToGoView: React.FC<WhereToGoViewProps> = ({ onOpenSpot }) => {
  const { tx } = useLanguage();

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-[#F6F3EE] px-4 pb-16 pt-12 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_50%_-20%,rgba(217,164,65,0.18),transparent_60%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <h1 className="font-display text-3xl font-extrabold leading-tight text-[#11382E] sm:text-5xl">
            {tx('Où aller au Bénin ?')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5C5548] sm:text-base">
            {tx('Un pays, mille façons de le découvrir.')}
          </p>
          <div className="mx-auto mt-6 h-0.5 w-16 rounded-full bg-[#D9A441]" />
        </div>

        <div className="grid gap-8 overflow-hidden rounded-[32px] bg-white px-5 py-8 text-[#11382E] shadow-[0_35px_90px_-35px_rgba(17,56,46,0.35)] ring-1 ring-[#11382E]/5 sm:px-9 sm:py-10 lg:grid-cols-2 lg:gap-x-12 lg:px-12 lg:py-12">
          <WhereToGoRow
            eyebrow="Inspirations"
            heading="Des expériences à vivre"
            icon={<Compass className="h-5 w-5" />}
            cards={INSPIRATION_CARDS}
            onSelect={onOpenSpot}
            tx={tx}
          />
          <WhereToGoRow
            eyebrow="Villes"
            heading="Des escales à explorer"
            icon={<MapPin className="h-5 w-5" />}
            cards={CITY_CARDS}
            onSelect={onOpenSpot}
            tx={tx}
          />
        </div>
      </div>
    </section>
  );
};

type RowProps = {
  eyebrow: string;
  heading: string;
  icon: React.ReactNode;
  cards: WhereToGoCard[];
  onSelect: (spotId: string, image?: string, carousel?: string[]) => void;
  tx: (text: string) => string;
};

const WhereToGoRow: React.FC<RowProps> = ({ eyebrow, heading, icon, cards, onSelect, tx }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  /** Interaction manuelle récente : on laisse la main à l'utilisateur un moment. */
  const manualUntil = useRef(0);

  const updateProgress = () => {
    const element = scrollRef.current;
    if (!element) return;
    const max = element.scrollWidth - element.clientWidth;
    setProgress(max > 0 ? (element.scrollLeft / max) * 100 : 100);
  };

  const scroll = (direction: -1 | 1) => {
    const element = scrollRef.current;
    if (!element) return;
    manualUntil.current = Date.now() + MANUAL_PAUSE;
    element.scrollBy({ left: direction * element.clientWidth * 0.75, behavior: 'smooth' });
  };

  /* Défilement automatique : le carrousel avance tout seul, puis revient au début. */
  useEffect(() => {
    const element = scrollRef.current;
    if (!element || paused) return undefined;
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const step = () => {
      const first = element.firstElementChild as HTMLElement | null;
      const gap = 16;
      return (first?.offsetWidth ?? element.clientWidth * 0.75) + gap;
    };

    const timer = window.setInterval(() => {
      if (document.hidden || Date.now() < manualUntil.current) return;
      const max = element.scrollWidth - element.clientWidth;
      if (max <= 4) return;
      if (element.scrollLeft >= max - 4) {
        element.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        element.scrollBy({ left: Math.min(step(), max - element.scrollLeft), behavior: 'smooth' });
      }
    }, AUTO_SCROLL_DELAY);

    return () => window.clearInterval(timer);
  }, [paused]);

  /** Images proposées au hero de la fiche : celles du lieu cliqué, rien d'autre. */
  const galleryFor = (card: WhereToGoCard) => card.gallery;

  return (
    <div
      className="min-w-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#B07A1E]">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#D9A441]/12 text-[#B07A1E]">
              {icon}
            </span>
            {tx(eyebrow)}
          </span>
          <h2 className="mt-2 font-display text-xl font-extrabold leading-snug text-[#11382E] sm:text-2xl">
            {tx(heading)}
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#F6F3EE] px-3 py-1 text-[10px] font-bold tracking-wide text-[#8A8578]">
          {String(cards.length).padStart(2, '0')}
        </span>
      </div>

      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs text-[#8A8578]">{tx('Faites défiler pour explorer')}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={tx('Précédent')}
            className="grid h-9 w-9 place-items-center rounded-full border border-[#E7E2D8] bg-white text-[#11382E] shadow-sm transition-all hover:border-[#D9A441] hover:bg-[#FBF6EA]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={tx('Suivant')}
            className="grid h-9 w-9 place-items-center rounded-full border border-[#E7E2D8] bg-white text-[#11382E] shadow-sm transition-all hover:border-[#D9A441] hover:bg-[#FBF6EA]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#11382E] px-4 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#0b2a21]"
          >
            {tx('Voir plus')}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div
          ref={scrollRef}
          onScroll={updateProgress}
          onTouchStart={() => {
            manualUntil.current = Date.now() + MANUAL_PAUSE;
          }}
          onWheel={() => {
            manualUntil.current = Date.now() + MANUAL_PAUSE;
          }}
          className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {cards.map((card, index) => (
            <button
              key={card.key}
              type="button"
              onClick={() => onSelect(card.target, card.image, galleryFor(card))}
              className="group/card relative block w-[72%] shrink-0 snap-start text-left sm:w-[46%] lg:w-[calc((100%-2rem)/3)]"
              title={tx(card.title)}
            >
              <span className="relative block h-40 overflow-hidden rounded-2xl bg-[#F6F3EE] shadow-sm transition-all duration-300 group-hover/card:shadow-xl sm:h-44">
                <OptimizedImage
                  src={card.image}
                  alt={tx(card.title)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#07130f]/55 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/85 text-[10px] font-bold text-[#11382E] backdrop-blur-md">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="absolute bottom-3 right-3 grid h-8 w-8 translate-y-1 place-items-center rounded-full bg-[#D9A441] text-[#11382E] opacity-0 transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
              <span className="mt-3 block text-sm font-bold leading-snug text-[#11382E] transition-colors group-hover/card:text-[#B07A1E]">
                {tx(card.title)}
              </span>
              <span className="mt-1 block h-0.5 w-6 rounded-full bg-[#D9A441]/60 transition-all duration-300 group-hover/card:w-10" />
            </button>
          ))}
        </div>
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-[#F6F3EE]">
          <div
            className="h-full rounded-full bg-[#D9A441] transition-[width] duration-200"
            style={{ width: `${Math.max(12, progress)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
