import { useLanguage } from "./useLang";

export default function LanguageSwitcher() {
  const { switchLanguage, language } = useLanguage();

  return (
    <div>
        NO SE USA
      <button disabled={language === "es"} onClick={() => switchLanguage("es")}>ES</button>
      <button disabled={language === "en"} onClick={() => switchLanguage("en")}>EN</button>
      <button disabled={language === "fr"} onClick={() => switchLanguage("fr")}>FR</button>
    </div>
  );
}
