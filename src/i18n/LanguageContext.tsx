import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Language, SUPPORTED_LANGUAGES, translate, translateText } from './translations';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  /** Traduit un texte français codé en dur ou issu des données. */
  tx: (text: string) => string;
}

const STORAGE_KEY = 'secretscape_language';

const LanguageContext = createContext<LanguageContextValue | null>(null);

const readInitialLanguage = (): Language => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
    return stored && SUPPORTED_LANGUAGES.includes(stored) ? stored : 'fr';
  } catch {
    return 'fr';
  }
};

/** Fournit la langue courante à toute l'application. */
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Stockage indisponible : la langue reste valable pour la session.
    }
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: (key: string) => translate(language, key),
      tx: (text: string) => translateText(language, text),
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
