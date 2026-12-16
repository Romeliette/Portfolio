"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, ReactNode } from "react";
import { createLocalStore } from "@/lib/localStore";

export type Language = "en" | "th";

const langStore = createLocalStore(
  "portfolio-lang",
  (v): v is Language => v === "en" || v === "th",
  "en",
);

export interface LocalizedText {
  en: string;
  th: string;
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  pick: (text: LocalizedText | string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  pick: (text) => (typeof text === "string" ? text : text.en),
});

/** Set to true to bring back the EN/TH switcher and saved language. */
export const LANGUAGE_SWITCH_ENABLED = true;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const saved = useSyncExternalStore(
    langStore.subscribe,
    langStore.getSnapshot,
    langStore.getServerSnapshot,
  );
  const lang: Language = LANGUAGE_SWITCH_ENABLED ? saved : "en";

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const setLang = (next: Language) => langStore.set(next);

  const toggleLang = () => {
    setLang(lang === "en" ? "th" : "en");
  };

  const pick = (text: LocalizedText | string) => {
    if (typeof text === "string") return text;
    return text[lang];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
