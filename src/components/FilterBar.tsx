import React from 'react';
import { SecretCategory, SecretLevel } from '../types';
import { CATEGORY_LABELS } from '../data/hiddenSpots';
import { ChevronDown, Grid, Map, MapPin, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface FilterBarProps {
  selectedCategory: SecretCategory | 'ALL';
  setSelectedCategory: (cat: SecretCategory | 'ALL') => void;
  selectedSecretLevel: SecretLevel | 'ALL';
  setSelectedSecretLevel: (lvl: SecretLevel | 'ALL') => void;
  viewMode: 'map' | 'grid';
  setViewMode: (mode: 'map' | 'grid') => void;
  totalSpotsCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  cities: string[];
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedSecretLevel,
  setSelectedSecretLevel,
  viewMode,
  setViewMode,
  totalSpotsCount,
  searchQuery,
  setSearchQuery,
  selectedCity,
  setSelectedCity,
  cities,
}) => {
  const { t, tx } = useLanguage();

  return (
    <div className="sticky top-[124px] z-30 border-b border-[#E7E2D8] bg-[#F6F3EE]/95 py-4 backdrop-blur-md md:top-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Recherche et ville — déplacées ici pour libérer l'en-tête */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8578]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('header.search')}
              aria-label={t('header.search')}
              className="w-full rounded-full border border-[#E7E2D8] bg-white py-2.5 pl-10 pr-4 text-xs text-[#11382E] placeholder-[#8A8578] shadow-sm transition-colors focus:border-[#D9A441] focus:outline-none focus:ring-1 focus:ring-[#D9A441]/40"
            />
          </div>
          <div className="relative shrink-0">
            <MapPin className="absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B07A1E]" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              aria-label={t('header.allCities')}
              className="w-full cursor-pointer appearance-none rounded-full border border-[#E7E2D8] bg-white py-2.5 pl-9 pr-9 text-xs font-semibold text-stone-600 shadow-sm transition-colors focus:border-[#D9A441] focus:outline-none focus:ring-1 focus:ring-[#D9A441]/40 sm:w-auto"
            >
              <option value="ALL">{t('header.allCities')}</option>
              {cities.map((city) => (
                <option key={city} value={city}>{tx(city)}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B07A1E]" />
          </div>
        </div>

        {/* Catégories, niveau et vue */}
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="scrollbar-none flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all ${
                selectedCategory === 'ALL'
                  ? 'bg-[#11382E] text-white shadow-sm'
                  : 'border border-[#E7E2D8] bg-white text-stone-500 hover:border-[#D9A441] hover:text-[#B07A1E]'
              }`}
            >
              {tx('Tous')} ({totalSpotsCount})
            </button>

            {Object.entries(CATEGORY_LABELS).map(([key, item]) => {
              const isActive = selectedCategory === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key as SecretCategory)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#11382E] text-white shadow-sm'
                      : 'border border-[#E7E2D8] bg-white text-stone-500 hover:border-[#D9A441] hover:text-[#B07A1E]'
                  }`}
                >
                  {tx(item.name)}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 md:justify-end">
            <div className="relative">
              <select
                value={selectedSecretLevel}
                onChange={(e) => setSelectedSecretLevel(e.target.value as SecretLevel | 'ALL')}
                className="cursor-pointer appearance-none rounded-full border border-[#E7E2D8] bg-white py-2 pl-4 pr-9 text-xs font-semibold text-stone-600 focus:border-[#D9A441] focus:outline-none focus:ring-1 focus:ring-[#D9A441]/40"
              >
                <option value="ALL">{tx('Tous les niveaux')}</option>
                <option value="facile">{tx('Accessible')}</option>
                <option value="moyen">{tx('Bien caché')}</option>
                <option value="insider">{tx("Secret d'initié")}</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B07A1E]" />
            </div>

            <div className="flex items-center gap-1 rounded-full border border-[#E7E2D8] bg-white p-1">
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  viewMode === 'map'
                    ? 'bg-[#11382E] text-white'
                    : 'text-stone-500 hover:text-[#B07A1E]'
                }`}
                id="view-map-toggle"
              >
                <Map className={`h-3.5 w-3.5 ${viewMode === 'map' ? 'text-[#D9A441]' : ''}`} />
                <span>{tx('Carte')}</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#11382E] text-white'
                    : 'text-stone-500 hover:text-[#B07A1E]'
                }`}
                id="view-grid-toggle"
              >
                <Grid className={`h-3.5 w-3.5 ${viewMode === 'grid' ? 'text-[#D9A441]' : ''}`} />
                <span>{tx('Catalogue')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
