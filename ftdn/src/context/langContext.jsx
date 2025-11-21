import { createContext, useState } from "react";
import { getTexts } from "../Config/i18n";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  // Tomar idioma guardado o español por defecto
  const storedLanguage = localStorage.getItem("language") || "es";
  const [language, setLanguage] = useState(storedLanguage);

  const switchLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const texts = getTexts(language);

  return (
    <LanguageContext.Provider value={{ texts, switchLanguage, language }}>
      {children}
    </LanguageContext.Provider>
  );
};
