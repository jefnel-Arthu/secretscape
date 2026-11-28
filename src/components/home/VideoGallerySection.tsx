import React from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { VIDEO_CLIPS, VIDEO_THEMES } from '../../data/videos';
import { useLanguage } from '../../i18n/LanguageContext';
import { VideoClip, VideoTheme } from '../../types';

const THEME_LABELS: Record<VideoTheme, string> = {
  littoral: 'Littoral',
  patrimoine: 'Patrimoine',
  culture: 'Culture',
  nature: 'Nature',
};

export const VideoGallerySection: React.FC = () => {
  const { tx } = useLanguage();
  const [theme, setTheme] = React.useState<VideoTheme | 'tous'>('tous');
  const [selected, setSelected] = React.useState<VideoClip | null>(null);

  const visibleClips = React.useMemo(
    () =>
      theme === 'tous'
        ? VIDEO_CLIPS
        : VIDEO_CLIPS.filter((clip) => clip.theme === theme),
    [theme],
  );

  React.useEffect(() => {
    if (!selected) return;

    const currentIndex = visibleClips.findIndex((clip) => clip.id === selected.id);
    const safeIndex = currentIndex === -1 ? 0 : currentIndex;
    const step = (direction: number) => {
      const nextIndex =
        (safeIndex + direction + visibleClips.length) % visibleClips.length;
      setSelected(visibleClips[nextIndex]);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected, visibleClips]);

  return (
    <section className="relative overflow-hidden bg-[#0b1b2b] py-16 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(90% 60% at 50% 0%, rgba(217,164,65,.14) 0%, rgba(11,27,43,0) 70%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-6 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[#D9A441] text-[11px] font-semibold tracking-[0.35em] uppercase">
              {tx('Carnet de voyage en mouvement')}
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              {tx('Le Bénin en ')}<span className="italic text-[#D9A441]">{tx('vidéos')}</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
              {tx('Douze plans, douze ambiances : plages, patrimoine, marchés et grands espaces. Cliquez sur une carte pour la regarder, puis enchaînez sur une autre — rien ne tourne en boucle.')}
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-white/40 lg:text-right">
            {tx('Clips sous licence Pexels. Certains plans sont des illustrations filmées ailleurs en Afrique : ils sont signalés dans chaque fiche.')}
          </p>
        </div>

        {/* Filtres */}
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label={tx('Filtrer les vidéos par thème')}>
          {VIDEO_THEMES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTheme(item.key)}
              aria-pressed={theme === item.key}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1b2b] ${
                theme === item.key
                  ? 'border-[#D9A441] bg-[#D9A441] text-stone-950'
                  : 'border-white/15 bg-white/5 text-white/70 hover:border-white/40 hover:text-white'
              }`}
            >
              {tx(item.label)}
              <span className="ml-2 opacity-60">
                {item.key === 'tous'
                  ? VIDEO_CLIPS.length
                  : VIDEO_CLIPS.filter((clip) => clip.theme === item.key).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grille */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleClips.map((clip) => (
            <button
              key={clip.id}
              type="button"
              onClick={() => setSelected(clip)}
              className="group relative aspect-video overflow-hidden rounded-2xl bg-stone-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1b2b]"
              aria-label={`${tx('Lire la vidéo :')} ${tx(clip.title)}`}
            >
              <img
                src={clip.poster}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07131f]/95 via-[#07131f]/20 to-transparent transition-opacity group-hover:via-[#07131f]/30" />

              <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2 py-1 font-mono text-[10px] text-white/90 backdrop-blur-sm">
                {tx(clip.duration)}
              </span>

              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/35 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#D9A441] group-hover:bg-[#D9A441] group-hover:text-stone-950">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>

              <span className="absolute inset-x-0 bottom-0 block p-4 sm:p-5">
                <span className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#D9A441]">
                  {tx(THEME_LABELS[clip.theme])}
                  <span className="h-px w-5 bg-[#D9A441]/60" />
                  {tx(clip.location)}
                </span>
                <span className="block font-serif text-xl text-white sm:text-2xl">
                  {tx(clip.title)}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lecteur */}
      {selected && (
        <div
          className="fixed inset-0 z-[700] flex items-center justify-center overflow-y-auto bg-stone-950/90 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={tx(selected.title)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1b2b] shadow-2xl sm:rounded-3xl">
            <div className="relative aspect-video w-full bg-black">
              <video
                key={selected.id}
                src={selected.src}
                poster={selected.poster}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={tx('Fermer la vidéo')}
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
            >
              <X className="h-5 w-5" />
            </button>

            {visibleClips.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const index = visibleClips.findIndex((clip) => clip.id === selected.id);
                    setSelected(visibleClips[(index - 1 + visibleClips.length) % visibleClips.length]);
                  }}
                  aria-label={tx('Vidéo précédente')}
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-80 backdrop-blur-sm transition-all hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const index = visibleClips.findIndex((clip) => clip.id === selected.id);
                    setSelected(visibleClips[(index + 1) % visibleClips.length]);
                  }}
                  aria-label={tx('Vidéo suivante')}
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-80 backdrop-blur-sm transition-all hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D9A441]">
                  {tx(THEME_LABELS[selected.theme])} · {tx(selected.location)} · {tx(selected.duration)}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                  {tx(selected.title)}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
                  {tx(selected.description)}
                </p>
                {selected.note && (
                  <p className="mt-3 text-xs italic leading-relaxed text-amber-200/70">
                    {tx(selected.note)}
                  </p>
                )}
              </div>
              <a
                href={selected.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-end text-xs text-white/45 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white/80"
              >
                {tx(selected.credit)} · {tx('voir sur Pexels')}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
