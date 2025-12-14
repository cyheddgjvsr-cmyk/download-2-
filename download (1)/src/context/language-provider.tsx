'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { translations } from '@/lib/translations';

type Language = 'en' | 'ru' | 'kk' | 'uk' | 'fr' | 'de' | 'hi' | 'es' | 'zh' | 'it' | 'uz' | 'hu' | 'sv' | 'pl';
type TranslationKey = keyof (typeof translations)['en'];

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Here you could add logic to load the saved language from localStorage
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  const setLanguageAndStore = (lang: Language) => {
    setLanguage(lang);
    // You could also save the language to localStorage here
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang);
    }
  };

  const t = (key: TranslationKey, vars: Record<string, string | number> = {}) => {
    // During server-side rendering and initial client-side render, always use the default language to prevent mismatch.
    const lang = isMounted ? language : 'en';
    let translation = translations[lang]?.[key] || translations['en'][key];
    
    Object.keys(vars).forEach(varKey => {
      const regex = new RegExp(`{${varKey}}`, 'g');
      translation = translation.replace(regex, String(vars[varKey]));
    });

    return translation;
  };

  const value = {
    language,
    setLanguage: setLanguageAndStore,
    t
  }

  return (
    <LanguageContext.Provider value={value}>
       {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
