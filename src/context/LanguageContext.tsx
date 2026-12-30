"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import es from "@/i18n/es.json";
import en from "@/i18n/en.json";

type Language = "es" | "en";
type Translations = typeof es;

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("es");
  const [t, setT] = useState<Translations>(es);

  useEffect(() => {
    const savedLang = localStorage.getItem("visuara_lang") as Language;
    if (savedLang && (savedLang === "es" || savedLang === "en")) {
      setLangState(savedLang);
      setT(savedLang === "es" ? es : en);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    setT(newLang === "es" ? es : en);
    localStorage.setItem("visuara_lang", newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage debe usarse dentro de LanguageProvider");
  }
  return context;
}
