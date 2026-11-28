import React from 'react';

/**
 * Vidéo de fond du hero : « ZONE5 Plage de Cotonou » (NR STUDIO Lab).
 *
 * La vidéo YouTube d'origine contenait des textes incrustés au centre à
 * plusieurs moments (générique, crédits). Les passages concernés ont été
 * retirés et les segments propres assemblés : `cotonou-hero-clean.mp4`.
 * Le fichier est hébergé localement : aucune interface YouTube, aucun texte,
 * et une lecture fiable même sans accès à YouTube.
 */
const HERO_VIDEO_URL = '/videos/cotonou-hero-clean.mp4';
const HERO_POSTER_URL = '/images/hero-video-poster.jpg';

export const HeroBackground: React.FC = () => {
  const [showVideo, setShowVideo] = React.useState(false);
  const [videoFailed, setVideoFailed] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setShowVideo(!media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b1b2b]" aria-hidden="true">
      <img
        src="/images/hero-benin.jpg"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {showVideo && !videoFailed && (
        <video
          src={HERO_VIDEO_URL}
          poster={HERO_POSTER_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
};
