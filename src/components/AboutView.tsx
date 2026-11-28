import React from 'react';
import { ArrowRight, Crown, Leaf, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface AboutViewProps {
  onNavigateToContact: () => void;
}

/** Page « À propos » : qui sommes-nous et comment nous travaillons. */
export const AboutView: React.FC<AboutViewProps> = ({ onNavigateToContact }) => {
  const { tx } = useLanguage();

  return (
    <section className="bg-[#F6F3EE] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16 max-w-3xl">
          <span className="block text-[11px] font-bold uppercase tracking-[0.35em] text-[#B07A1E]">
            {tx('À propos')}
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#11382E]">
            {tx('Un petit pays,')}
            <br />
            <span className="italic text-[#D9A441]">{tx('de grandes histoires.')}</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-stone-700">
            {tx('Du tumulte coloré de Cotonou aux silences de la Pendjari, le Bénin ne se visite pas : il se vit. Entre héritages royaux, spiritualité vivante et hospitalité sans détour, chaque rencontre laisse une empreinte.')}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-stone-600">
            {tx("Nous ne recopions pas de listes : chaque adresse est visitée, datée et corrigée par des habitants. C'est ce qui nous permet de vous envoyer ailleurs, vraiment.")}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative h-[360px] overflow-hidden rounded-3xl sm:h-[480px]">
            <OptimizedImage
              src="/images/localized/ambiance-et-rencontres-au-benin-8597ad.jpg"
              alt={tx('Ambiance et rencontres au Bénin')}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                icon: Crown,
                title: 'Culture & Histoire',
                desc: 'Palais royaux, Route des Esclaves, traditions vivantes.',
              },
              {
                icon: Leaf,
                title: 'Nature sauvage',
                desc: 'Safari, mangroves, parcs naturels, paysages protégés.',
              },
              {
                icon: Users,
                title: 'Rencontres locales',
                desc: 'Des expériences guidées par celles et ceux qui vivent ici.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#11382E]/5">
                  <Icon className="h-5 w-5 text-[#11382E]" />
                </span>
                <h2 className="font-display text-base text-[#11382E]">{tx(title)}</h2>
                <p className="mt-2 text-xs leading-relaxed text-stone-600">{tx(desc)}</p>
              </div>
            ))}
          </div>
        </div>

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
