import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { TranslationSchema } from '../data/translations';
import { faTranslations } from '../data/translations.fa';
import type { Direction, Language } from '../types/home.types';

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
    return 'fa';
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'fa') {
      return stored;
    }
  } catch {
    // Ignore storage read failures
  }
  return 'fa';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(resolveInitialLanguage);
  const [enCopy, setEnCopy] = useState<TranslationSchema | null>(null);

  const direction: Direction = language === 'fa' ? 'rtl' : 'ltr';
  const activeCopy = language === 'en' && enCopy ? enCopy : faTranslations;

  useEffect(() => {
    if (language !== 'en' || enCopy) {
      return;
    }
    let cancelled = false;
    void import('../data/translations.en').then((mod) => {
      if (!cancelled) {
        setEnCopy(mod.enTranslations);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [language, enCopy]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = direction;

    const metaCopy = activeCopy.meta;
    document.title = metaCopy.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', metaCopy.description);
    }
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) {
      ogTitleEl.setAttribute('content', metaCopy.title);
    }
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) {
      ogDescEl.setAttribute('content', metaCopy.description);
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write failures
    }
  }, [language, direction, activeCopy]);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'fa' ? 'en' : 'fa'));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      direction,
      isRtl: direction === 'rtl',
      t: activeCopy,
      setLanguage,
      toggleLanguage,
    }),
    [language, direction, activeCopy, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
