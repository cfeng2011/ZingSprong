import { createContext, useContext, useState } from 'react';
import { STR } from './data/strings';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'zodiac-lang';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'nl' || saved === 'en') return saved;
    } catch {
      // storage unavailable
    }
    return 'nl'; // Dutch-first
  });

  const toggleLang = () => {
    setLang((prev) => {
      const next = prev === 'nl' ? 'en' : 'nl';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: STR[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
