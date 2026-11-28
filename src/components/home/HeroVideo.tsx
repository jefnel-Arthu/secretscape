import React from 'react';
import { HERO_VIDEOS } from '../../data/videos';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Playlist du hero : chaque clip est lu une seule fois, puis laisse la place
 * au suivant. Aucun plan ne se répète tant que toute la playlist n'est pas
 * passée, et les vidéos sont remplacées (pas de boucle sur le même fichier).
 */
export const HeroVideo: React.FC = () => {
  const { tx } = useLanguage();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([]);
  const prefersReducedMotion = React.useRef(false);

  React.useEffect(() => {
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  React.useEffect(() => {
    if (prefersReducedMotion.current) return;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex) {
        try {
          video.currentTime = 0;
        } catch {
          // Métadonnées pas encore chargées : la lecture démarre depuis le début de toute façon.
        }
        void video.play().catch(() => {
          // Lecture automatique refusée : le poster du clip reste visible.
        });
      } else {
        video.pause();
      }
    });
  }, [activeIndex]);

  const goTo = React.useCallback((index: number) => {
    setActiveIndex(((index % HERO_VIDEOS.length) + HERO_VIDEOS.length) % HERO_VIDEOS.length);
  }, []);

  const active = HERO_VIDEOS[activeIndex];

  return (
    <div className="absolute inset-0 bg-[#0b1b2b]">
      {HERO_VIDEOS.map((clip, index) => (
        <video
          key={clip.id}
          ref={(element) => {
            videoRefs.current[index] = element;
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          src={clip.src}
          poster={clip.poster}
          muted
          playsInline
          preload={index === activeIndex ? 'auto' : 'metadata'}
          aria-hidden="true"
          tabIndex={-1}
          onEnded={() => {
            if (index === activeIndex) goTo(index + 1);
          }}
        />
      ))}

      {/* Légende + navigation de la playlist */}
      <div className="absolute bottom-5 left-4 right-4 z-10 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-8 sm:right-8 lg:left-10 lg:right-10">
        <div className="flex items-center gap-3 rounded-full bg-[#0b1b2b]/45 py-2 pl-3 pr-4 text-white backdrop-blur-sm">
          <span className="font-mono text-[10px] tracking-widest text-[#D9A441]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_VIDEOS.length).padStart(2, '0')}
          </span>
          <span className="text-[11px] font-medium sm:text-xs" aria-live="polite">
            {tx(active.title)}
          </span>
          <div className="ml-1 flex items-center gap-1.5">
            {HERO_VIDEOS.map((clip, index) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`${tx('Voir :')} ${tx(clip.title)}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1b2b] ${
                  index === activeIndex ? 'w-6 bg-[#D9A441]' : 'w-1.5 bg-white/45 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>

        <a
          href={active.creditUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-[9px] text-white/45 transition-colors hover:text-white/80 sm:block"
        >
          {tx('Vidéo :')} {tx(active.title)} · {tx(active.credit)}
        </a>
      </div>
    </div>
  );
};
