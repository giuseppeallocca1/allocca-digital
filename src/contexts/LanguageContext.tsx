import { createContext, useContext, useMemo } from "react";
import { translations, Language } from "@/i18n/translations";

interface LanguageContextType {
  language: Language;
  t: (key: string) => string;
  langPrefix: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const language: Language = "it";
  const langPrefix = "";

  const t = useMemo(() => {
    const dict = translations[language];
    return (key: string) => dict[key] ?? key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, t, langPrefix }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
