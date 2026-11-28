import React from 'react';
import { ArrowLeft, Cookie, FileText, Scale, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type LegalTab = 'mentions' | 'terms' | 'privacy' | 'cookies';

interface LegalViewProps {
  tab: LegalTab;
  onTabChange: (tab: LegalTab) => void;
  onClose: () => void;
}

const TABS: { key: LegalTab; labelKey: string; icon: React.ElementType }[] = [
  { key: 'mentions', labelKey: 'legal.tab.mentions', icon: FileText },
  { key: 'terms', labelKey: 'legal.tab.terms', icon: Scale },
  { key: 'privacy', labelKey: 'legal.tab.privacy', icon: ShieldCheck },
  { key: 'cookies', labelKey: 'legal.tab.cookies', icon: Cookie },
];

/** Vue plein écran hébergeant les pages légales liées depuis le pied de page. */
export const LegalView: React.FC<LegalViewProps> = ({ tab, onTabChange, onClose }) => {
  const { t } = useLanguage();
  const active = TABS.find((item) => item.key === tab) || TABS[0];

  return (
    <div className="fixed inset-0 z-[850] overflow-y-auto bg-[#F6F3EE]">
      <section className="relative overflow-hidden bg-[#11382E]">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(70% 80% at 80% 0%, rgba(217,164,65,.18) 0%, rgba(17,56,46,0) 70%)',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9A441]/60 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D9A441]/60 hover:text-[#D9A441]"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('legal.back')}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="rounded-full border border-white/15 bg-white/5 p-2 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#D9A441]">
            Cap Bénin
          </p>
          <h1 className="mt-2 font-display text-3xl text-white sm:text-4xl">{t('legal.title')}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">{t('legal.subtitle')}</p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="scrollbar-none flex gap-2 overflow-x-auto pb-2">
          {TABS.map(({ key, labelKey, icon: Icon }) => {
            const isActive = key === active.key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onTabChange(key)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-[#11382E] text-white shadow-sm'
                    : 'border border-[#E7E2D8] bg-white text-stone-500 hover:border-[#D9A441] hover:text-[#B07A1E]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-[#D9A441]' : ''}`} />
                {t(labelKey)}
              </button>
            );
          })}
        </div>

        <article className="mt-6 rounded-2xl border border-[#EDE7DA] bg-white p-6 shadow-sm sm:p-10">
          <h2 className="font-display text-2xl text-[#11382E]">{t(active.labelKey)}</h2>
          <div className="mt-5 whitespace-pre-line text-sm leading-7 text-[#5C5548]">
            {t(`legal.${active.key}.body`)}
          </div>
          <p className="mt-8 rounded-xl border border-[#D9A441]/30 bg-[#D9A441]/10 px-4 py-3 text-xs leading-relaxed text-[#8A6320]">
            {t('legal.note')}
          </p>
        </article>
      </div>
    </div>
  );
};
