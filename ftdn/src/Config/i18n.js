import textsEn from "./lang/en";
import textsEs from "./lang/es";
import textsFr from "./lang/fr";

const languages = {
  en: textsEn,
  es: textsEs,
  fr: textsFr,
};

export const getTexts = (lang = "es") => {
  return languages[lang] || languages["es"];
};
