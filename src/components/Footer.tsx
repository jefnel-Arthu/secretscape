import React from 'react';
import { ArrowUp, Instagram, Linkedin, Mail, Music2, Phone, Youtube } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { AGENCY_CONTACT, AGENCY_PHONE_HREF } from '../data/contact';
import { LegalTab } from './LegalView';

interface FooterProps {
  onLegal: (tab: LegalTab) => void;
}

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/explore.benin', icon: Instagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/@explore.benin', icon: Music2 },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/benin-tourisme', icon: Linkedin },
  { label: 'YouTube', href: 'https://www.youtube.com/@benin.tourisme', icon: Youtube },
];

const LEGAL_LINKS: { key: string; tab: LegalTab }[] = [
  { key: 'footer.legal', tab: 'mentions' },
  { key: 'footer.terms', tab: 'terms' },
  { key: 'footer.privacy', tab: 'privacy' },
  { key: 'footer.cookies', tab: 'cookies' },
];

/** Pied de page volontairement minimal : contact, réseaux, légal et retour en haut. */
export const Footer: React.FC<FooterProps> = ({ onLegal }) => {
  const { t } = useLanguage();

  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const labelClass =
    'mb-2 block text-[10px] font-bold uppercase tracking-[0.28em] text-[#F2CE86]';
  const linkClass =
    'inline-flex items-center gap-2 text-xs text-stone-400 transition-colors hover:text-[#D9A441]';
  const legalClass =
    'text-[11px] text-stone-500 transition-colors hover:text-[#D9A441]';

  return (
    <footer className="relative overflow-hidden bg-[#11382E] text-stone-300">
      <div className="gold-shimmer pointer-events-none absolute inset-x-0 top-0 h-[2px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          {/* Contact direct */}
          <div>
            <span className={labelClass}>{t('footer.contact')}</span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href={AGENCY_PHONE_HREF} className={linkClass}>
                <Phone className="h-3.5 w-3.5 text-[#D9A441]" />
                {AGENCY_CONTACT.phone}
              </a>
              <a href={`mailto:${AGENCY_CONTACT.email}`} className={linkClass}>
                <Mail className="h-3.5 w-3.5 text-[#D9A441]" />
                {AGENCY_CONTACT.email}
              </a>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className="sm:text-center">
            <span className={labelClass}>{t('footer.follow')}</span>
            <div className="flex flex-wrap gap-2">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-stone-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9A441] hover:bg-[#D9A441] hover:text-stone-950"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Légal et retour en haut */}
          <div className="sm:text-right">
            <span className={labelClass}>{t('footer.legal')}</span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:justify-end">
              {LEGAL_LINKS.map(({ key, tab }) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onLegal(tab)}
                  className={legalClass}
                >
                  {t(key)}
                </button>
              ))}
              <button
                type="button"
                onClick={backToTop}
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-stone-400 transition-all duration-300 hover:border-[#D9A441]/50 hover:bg-[#D9A441]/10 hover:text-[#F2CE86]"
              >
                <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
                {t('footer.backToTop')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
