import React from 'react';
import { ArrowDown, ArrowRight, Crown, Palette, Trees, Heart } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface AboutViewProps {
  onNavigateToContact: () => void;
}

/** Page « À propos » : qui sommes-nous, notre mission et pourquoi choisir le Bénin. */
export const AboutView: React.FC<AboutViewProps> = ({ onNavigateToContact }) => {
  const { tx } = useLanguage();
  const [heroReady, setHeroReady] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  const VALUES = [
    {
      icon: Crown,
      title: 'Histoire',
      desc: 'Explorez un héritage puissant, porté par des récits, des royaumes et des mémoires uniques.',
    },
    {
      icon: Palette,
      title: 'Culture',
      desc: 'Plongez dans une profondeur culturelle rare, vivante dans les traditions, les arts et les savoir-faire.',
    },
    {
      icon: Trees,
      title: 'Nature',
      desc: 'Découvrez des paysages variés entre littoral, lagunes, forêts et grands espaces.',
    },
    {
      icon: Heart,
      title: 'Hospitalité',
      desc: 'Visitez un pays chaleureux où chaque échange donne au séjour une dimension humaine.',
    },
  ];

  return (
    <section className="bg-white">
      {/* ═══ HERO (même structure que le hero de l'accueil) ═══ */}
      <section className="relative h-[100vh] min-h-[700px] flex items-center overflow-hidden bg-[#0b1b2b]">
        {/* Fond : google-photo (même image que la section « Qui sommes-nous »). */}
        <div className="absolute inset-0 overflow-hidden bg-[#0b1b2b]">
          <OptimizedImage
            src="/images/localized/google-photo.jpg"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        {/* Voile léger : sombre derrière le texte à gauche, quasi transparent à droite. */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b2b]/60 via-[#0b1b2b]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b2b]/45 via-transparent to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8">
            <div className={`transition-all duration-1000 delay-500 ${heroReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-[90px] xl:text-[100px] leading-[0.9] tracking-tight drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
                <span className="block text-white">{tx('Qui sommes-nous')}</span>
              </h1>
            </div>
            <p className={`text-white/80 text-base sm:text-lg leading-relaxed max-w-xl transition-all duration-1000 delay-700 ${heroReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              {tx("Bénin Tourisme, l'Agence Béninoise pour le Développement du Tourisme, révèle la destination, accompagne son essor et invite chaque voyageur à vivre pleinement le Bénin.")}
            </p>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
          <div className="flex flex-col items-center gap-1 text-white/40 animate-bounce">
            <span className="text-[9px] font-bold tracking-widest uppercase">Scroll</span>
            <ArrowDown className="w-4 h-4" />
          </div>
        </div>
      </section>

      {/* ═══ Section de présentation (deux colonnes) ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Colonne gauche : 60 % */}
          <div className="lg:w-3/5 space-y-6">
            <span className="block text-[11px] font-bold uppercase tracking-[0.35em] text-[#B07A1E]">
              {tx('Qui sommes-nous')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#11382E] leading-tight">
              {tx('Qui sommes-nous')}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-stone-700">
              {tx("Bénin Tourisme, l'Agence Béninoise pour le Développement du Tourisme, révèle la destination, accompagne son essor et invite chaque voyageur à vivre pleinement le Bénin.")}
            </p>
          </div>
          {/* Colonne droite : grande photo */}
          <div className="relative h-[440px] sm:h-[520px] overflow-hidden rounded-3xl shadow-lg">
            <OptimizedImage
              src="/images/localized/ambiance-et-rencontres-au-benin-8597ad.jpg"
              alt={tx('Ambiance et rencontres au Bénin')}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* ═══ Section alternée 1 : image à gauche, texte à droite ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative h-[440px] sm:h-[520px] overflow-hidden rounded-3xl shadow-lg">
            <OptimizedImage
              src="/images/localized/ambiance-beninoise-1f72ae.jpg"
              alt={tx('Ambiance béninoise')}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl text-[#11382E] leading-tight">
              {tx('Notre mission')}
            </h2>
            <h3 className="text-xl sm:text-2xl text-[#11382E]">
              {tx('Révéler le Bénin et inspirer chaque voyageur')}
            </h3>
            <p className="text-base sm:text-lg leading-relaxed text-stone-700">
              {tx("Bénin Tourisme développe et fait rayonner la destination en valorisant ses patrimoines, en accompagnant les acteurs et en renforçant la qualité de l'offre touristique nationale. Sa mission : révéler un pays d'émotions, faciliter la préparation du séjour et créer les conditions d'expériences authentiques, fluides, responsables et profondément mémorables pour tous les voyageurs.")}
            </p>
            <p className="text-sm leading-relaxed text-stone-600">
              {tx("Ce portail officiel vous invite à découvrir le Bénin, à préparer votre voyage et à imaginer un séjour qui vous ressemble. Pensé pour les visiteurs internationaux comme pour la diaspora, il s'enrichira de nouvelles inspirations, expériences et informations pour explorer pleinement la destination.")}
            </p>
          </div>
        </div>
      </div>

      {/* ═══ Section alternée 2 : texte à gauche, image à droite ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl text-[#11382E] leading-tight">
              {tx('Pourquoi choisir le Bénin ?')}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#11382E]/5">
                    <Icon className="h-5 w-5 text-[#11382E]" />
                  </span>
                  <h3 className="font-display text-base text-[#11382E]">{tx(title)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">{tx(desc)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[440px] sm:h-[520px] overflow-hidden rounded-3xl shadow-lg">
            <OptimizedImage
              src="/images/localized/kpasse-foret.jpg"
              alt={tx('Ambiance et rencontres au Bénin')}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Pied de page */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <p className="text-sm leading-relaxed text-stone-600">
          {tx('Le portail officiel du tourisme de la République du Bénin. Découvrez, préparez, voyagez.')}
        </p>

        <button
          type="button"
          onClick={onNavigateToContact}
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-[#D9A441] px-8 py-4 text-sm font-bold text-stone-950 transition-colors hover:bg-[#c89433]"
        >
          {tx('Parlons de votre voyage')}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
};
