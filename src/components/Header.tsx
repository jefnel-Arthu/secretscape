import React, { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

type Tab = 'home' | 'map' | 'gallery' | 'souvenirs' | 'calendar' | 'addSpot' | 'favorites' | 'services' | 'contact' | 'about' | 'whereToGo' | 'admin';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  /** En-tête blanc transparent au-dessus d'un hero plein écran. */
  forceOverHero?: boolean;
}

const NAV_ITEMS: { tab: Tab; labelKey: string }[] = [
  { tab: 'home', labelKey: 'nav.home' },
  { tab: 'map', labelKey: 'nav.places' },
  { tab: 'gallery', labelKey: 'nav.agenda' },
  { tab: 'souvenirs', labelKey: 'nav.souvenirs' },
  { tab: 'calendar', labelKey: 'nav.plan' },
  { tab: 'favorites', labelKey: 'nav.favorites' },
  { tab: 'contact', labelKey: 'nav.contact' },
  { tab: 'about', labelKey: 'nav.about' },
  { tab: 'whereToGo', labelKey: 'nav.whereToGo' },
];

/** Icône globe identique à celle du portail Bénin Tourisme. */
const GlobeIcon: React.FC = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 2.7 3.8 6 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-6-3.8-9s1.3-6.3 3.8-9Z" />
  </svg>
);

/** En-tête épuré : marque, navigation et icône de langue façon portail officiel. */
export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, forceOverHero = false }) => {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!languageOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLanguageOpen(false);
    };
    const onPointerDown = (event: MouseEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) setLanguageOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [languageOpen]);

  // Sur l'accueil (et la page « À propos »), au sommet, le hero remonte derrière l'en-tête transparent.
  const overHero = forceOverHero || (activeTab === 'home' && !scrolled);

  const navButton = ({ tab, labelKey }: { tab: Tab; labelKey: string }) => {
    const isActive = activeTab === tab;
    return (
      <button
        key={tab}
        type="button"
        onClick={() => setActiveTab(tab)}
        aria-current={isActive ? 'page' : undefined}
        className={`relative shrink-0 py-2 text-sm font-semibold drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-[#D9A441] after:transition-transform after:duration-300 ${
          isActive
            ? overHero
              ? 'text-[#FFD400] after:scale-x-100 after:bg-[#FFD400] after:shadow-[0_0_10px_rgba(255,212,0,0.9)]'
              : 'text-[#B07A1E] after:scale-x-100 after:shadow-[0_0_8px_rgba(217,164,65,0.5)]'
            : overHero
              ? 'text-white after:scale-x-0 hover:text-[#FFD400] hover:after:bg-[#FFD400] hover:after:scale-x-100'
              : 'text-[#5C5548] after:scale-x-0 hover:text-[#11382E] hover:after:scale-x-100'
        }`}
      >
        {t(labelKey)}
      </button>
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        overHero
          ? '-mb-20 border-transparent bg-transparent md:-mb-24'
          : 'border-[#E7E2D8] bg-[#F6F3EE]/95 shadow-sm shadow-[#11382E]/5 backdrop-blur-md'
      }`}
    >
      {overHero && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b1b2b]/90 via-[#0b1b2b]/45 to-transparent md:h-20"
          aria-hidden="true"
        />
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Ligne principale */}
        <div className="flex h-20 items-center justify-between gap-6 md:h-24">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#F2CE86] via-[#D9A441] to-[#A9741F] shadow-lg shadow-[#D9A441]/25 ring-4 ring-[#D9A441]/10 transition-all duration-300 group-hover:shadow-[#D9A441]/50 group-hover:ring-[#D9A441]/25">
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                aria-hidden="true"
              />
              <Compass className="relative h-5 w-5 text-stone-950 stroke-[2.5]" />
            </div>
            <div className="hidden sm:block">
              <span className={`block text-xl font-bold leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] ${overHero ? 'text-white' : 'text-[#11382E]'}`}>
                Cap <span className={overHero ? 'text-[#F2CE86]' : 'text-[#B07A1E]'}>Bénin</span>
              </span>
              <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.4em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] ${overHero ? 'text-white/75' : 'text-[#8A8578]'}`}>
                Évasion
              </span>
            </div>
          </button>

          {/* Navigation — texte seul, beaucoup d'espace */}
          <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Navigation principale">
            {NAV_ITEMS.map(navButton)}
          </nav>

          {/* Icône de langue, comme sur Bénin Tourisme */}
          <div className="relative shrink-0" ref={languageRef}>
            <button
              type="button"
              onClick={() => setLanguageOpen((open) => !open)}
              aria-expanded={languageOpen}
              aria-haspopup="menu"
              aria-label={t('header.language')}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A441] ${
                overHero
                  ? 'text-white hover:bg-white hover:text-[#11382E]'
                  : 'text-[#11382E] hover:bg-white hover:text-[#11382E]'
              }`}
            >
              <GlobeIcon />
            </button>

            {languageOpen && (
              <div
                role="menu"
                aria-label={t('header.language')}
                className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-48 overflow-y-auto rounded-xl border border-[#E7E2D8] bg-white py-1 shadow-xl shadow-[#11382E]/15"
              >
                {LANGUAGE_OPTIONS.map(({ code, label }) => (
                  <button
                    key={code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={language === code}
                    onClick={() => {
                      setLanguage(code);
                      setLanguageOpen(false);
                    }}
                    className={`block w-full px-5 py-2 text-start text-sm transition-colors ${
                      language === code
                        ? 'font-bold text-[#11382E]'
                        : 'font-normal text-[#5C5548] hover:bg-[#F6F3EE] hover:text-[#11382E]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Navigation mobile — fine et défilante */}
        <nav
          className="scrollbar-none flex items-center gap-6 overflow-x-auto pb-3 md:hidden"
          aria-label="Navigation principale"
        >
          {NAV_ITEMS.map(navButton)}
        </nav>
      </div>
    </header>
  );
};
