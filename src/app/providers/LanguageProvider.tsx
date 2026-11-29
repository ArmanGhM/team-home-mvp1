import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { translations, type TranslationSchema } from '../../shared/data/translations';
import type { Direction, Language } from '../../shared/types';

const LANG_STORAGE_KEY = 'prism4-lang';

export interface LanguageContextValue {
  language: Language;
  direction: Direction;
  isRtl: boolean;
  t: TranslationSchema;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolveInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'fa' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage read failures
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(resolveInitialLanguage);

  const direction: Direction = language === 'fa' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = direction;

    const metaCopy = translations[language].meta;
    document.title = metaCopy.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', metaCopy.description);
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write failures
    }
  }, [language, direction]);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'fa' : 'en'));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction,
      isRtl: direction === 'rtl',
      t: translations[language],
      setLanguage,
      toggleLanguage,
    }),
    [language, direction, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
