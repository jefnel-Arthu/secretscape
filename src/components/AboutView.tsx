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
              {tx("Cap Bénin est un guide de voyage né au Bénin, porté par des guides qui y vivent. Des lieux secrets vérifiés sur le terrain, des itinéraires sur mesure et des rencontres vraies, loin des sentiers recopiés.")}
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
        <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-10 lg:gap-16 items-start">
          {/* Colonne gauche : texte */}
          <div className="space-y-6">
            <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.35em] text-[#B07A1E]">
              {tx('Qui sommes-nous')}
            </span>
            <h2 className="font-display text-xl sm:text-3xl lg:text-4xl text-[#11382E] leading-tight">
              {tx('Le Bénin raconté par ceux qui y vivent')}
            </h2>
            <p className="text-xs sm:text-base lg:text-lg leading-relaxed text-stone-700">
              {tx("Cap Bénin est né d'un constat simple : le Bénin se raconte trop souvent en une poignée de lieux connus, alors qu'il déborde d'histoires, d'adresses et de visages qui ne figurent dans aucun guide. Nous avons voulu changer cela. Cap Bénin est un guide de voyage indépendant, imaginé et porté depuis Cotonou par des guides, des passionnés et des habitants qui vivent au quotidien les lieux dont ils parlent.")}
            </p>
            <p className="text-xs sm:text-base leading-relaxed text-stone-700">
              {tx("Concrètement, nous parcourons le pays toute l'année — de Cotonou à la Pendjari, de Ouidah à Boukoumbé, des berges du lac Nokoué aux collines de Dassa-Zoumé. Sur le terrain, nous visitons chaque lieu, nous rencontrons ceux qui le font vivre, nous notons les horaires, les tarifs, les saisons, les pistes d'accès et les petits détails qui font la différence entre une visite et une vraie rencontre. Chaque fiche est ensuite datée, relue et corrigée par des habitants : rien n'est recopié d'un site à l'autre.")}
            </p>
            <p className="text-xs sm:text-base leading-relaxed text-stone-700">
              {tx("Vous y trouverez des lieux secrets et insolites, des expériences authentiques — une partie de pêche au lever du jour à Ganvié, une promenade en pirogue sur la Rivière Noire, une danse Guèlèdè à Covè, les bains d'argile de Possotomé —, mais aussi des itinéraires modulables, un calendrier de voyage jour par jour et des informations pratiques pour préparer votre séjour sans mauvaise surprise. Que vous veniez pour une semaine, un week-end ou que vous soyez de la diaspora en quête de racines, Cap Bénin s'adapte à votre rythme, à vos envies et à votre budget.")}
            </p>
            <p className="text-xs sm:text-base leading-relaxed text-stone-700">
              {tx("Notre façon de voyager est simple et exigeante : petits groupes plutôt que bus de cinquante personnes, guides et artisans rémunérés, familles et ateliers locaux au cœur de l'expérience. Le voyage profite d'abord à ceux qui le racontent. Nous croyons qu'un pays se découvre mieux par la rencontre que par la liste, et que la plus belle des découvertes reste souvent celle qu'on n'avait pas prévue.")}
            </p>
          </div>
          {/* Colonne droite : grande photo */}
          <div className="relative h-[260px] sm:h-[420px] lg:h-[600px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg md:sticky md:top-24">
            <OptimizedImage
              src="/images/localized/cap-benin-section-2.jpg"
              alt={tx("Pirogues sur l'eau au Bénin")}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* ═══ Section alternée 1 : image à gauche, texte à droite ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-10 lg:gap-16 items-start">
          <div className="relative h-[260px] sm:h-[420px] lg:h-[600px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg md:sticky md:top-24">
            <OptimizedImage
              src="/images/localized/ambiance-beninoise-1f72ae.jpg"
              alt={tx('Ambiance béninoise')}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="font-display text-xl sm:text-3xl lg:text-4xl text-[#11382E] leading-tight">
              {tx('Notre mission')}
            </h2>
            <h3 className="text-base sm:text-xl lg:text-2xl text-[#11382E]">
              {tx("Vous emmener là où les guides ne s'arrêtent pas")}
            </h3>
            <p className="text-xs sm:text-base lg:text-lg leading-relaxed text-stone-700">
              {tx("La mission de Cap Bénin tient en quelques mots : révéler un Bénin vivant, multiple et généreux, loin des circuits balisés, et donner à chaque voyageur les moyens de vivre un séjour qui lui ressemble. Nous ne cherchons pas à cocher des monuments : nous construisons avec vous un carnet de voyage, étape par étape, où chaque journée a du sens et où chaque rencontre laisse une empreinte.")}
            </p>
            <p className="text-xs sm:text-base leading-relaxed text-stone-700">
              {tx("Ce travail, nous le faisons avec celles et ceux qui habitent le Bénin : guides locaux, artisans, familles, pêcheurs, restaurateurs, artistes et acteurs culturels. Chaque lieu publié est visité, daté et corrigé par des habitants ; chaque itinéraire se compose à votre rythme, selon vos envies et votre budget, et se réajuste autant de fois que nécessaire. Le voyage profite d'abord à ceux qui le racontent.")}
            </p>
            <p className="text-[11px] sm:text-sm leading-relaxed text-stone-600">
              {tx("Rien n'est figé : le carnet s'enrichit en continu de nouvelles adresses, de nouvelles expériences et de nouvelles rencontres, grâce aux voyageurs qui nous signalent un lieu, partagent leurs souvenirs ou nous proposent une pépite. C'est cette intelligence collective, ancrée dans le réel, qui fait de Cap Bénin bien plus qu'un guide : un compagnon de route.")}
            </p>
          </div>
        </div>
      </div>

      {/* ═══ Section alternée 2 : texte à gauche, image à droite ═══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-10 lg:gap-16 items-start">
          <div className="space-y-6">
            <h2 className="font-display text-xl sm:text-3xl lg:text-4xl text-[#11382E] leading-tight">
              {tx('Pourquoi choisir le Bénin ?')}
            </h2>
            <div className="grid gap-3 sm:gap-6 sm:grid-cols-2">
              {VALUES.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-stone-200 bg-white p-3 sm:p-5 shadow-sm"
                >
                  <span className="mb-2 sm:mb-4 flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#11382E]/5">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#11382E]" />
                  </span>
                  <h3 className="font-display text-sm sm:text-base text-[#11382E]">{tx(title)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">{tx(desc)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[260px] sm:h-[420px] lg:h-[600px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg md:sticky md:top-24">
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
          {tx('Cap Bénin — les lieux secrets du Bénin, racontés par ceux qui y vivent. Cotonou, Bénin.')}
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
