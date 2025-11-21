import { useLanguage } from "../context/useLang";
import { useTheme } from "../context/themeContext";
import "../styles/settings.css";

export const Settings = () => {
  const { texts, switchLanguage, language } = useLanguage();
  const { theme, switchTheme } = useTheme();

  return (
    <div className={`settings-page ${theme}`}>
      <div className="settings-container">
        <h1>{texts.settingsTitle}</h1>

        {/* --- Sección de idioma --- */}
        <div className="setting-section">
          <h2 className="section-title">{texts.config.langTitle}</h2>
          <p className="section-description">{texts.config.lang_description}</p>

          <div className="btn-group">
            <div className="btn-wrapper">
              <button
                className="language-btn"
                onClick={() => switchLanguage("es")}
                disabled={language === "es"}
                aria-label={texts.config.lang.esp.label}>
                {texts.config.lang.esp.esp}
              </button>
            </div>

            <div className="btn-wrapper">
              <button
                className="language-btn"
                onClick={() => switchLanguage("en")}
                disabled={language === "en"}
                aria-label={texts.config.lang.eng.label}>
                {texts.config.lang.eng.eng}
              </button>
            </div>

            <div className="btn-wrapper">
              <button
                className="language-btn"
                onClick={() => switchLanguage("fr")}
                disabled={language === "fr"}
                aria-label={texts.config.lang.fra.label}>
                {texts.config.lang.fra.fra}
              </button>
            </div>
          </div>
        </div>
        <hr />
        {/* --- Sección de tema --- */}
        <div className="setting-section">
          <h2 className="section-title">{texts.config.themeTitle}</h2>
          <p className="section-description">
            {texts.config.theme_description}
          </p>

          <div className="btn-group">
            {/* Tema Claro */}
            <div className="btn-wrapper">
              <button
                className="theme-btn"
                onClick={() => switchTheme("light")}
                disabled={theme === "light"}
                aria-label="Cambiar tema a claro">
                {texts.config.themes.light}
              </button>
            </div>

            {/* Tema Oscuro */}
            <div className="btn-wrapper">
              <button
                className="theme-btn"
                onClick={() => switchTheme("dark")}
                disabled={theme === "dark"}
                aria-label="Cambiar tema a oscuro">
                {texts.config.themes.dark}
              </button>
            </div>

            {/* Tema Azul */}
            <div className="btn-wrapper">
              <button
                className="theme-btn"
                onClick={() => switchTheme("dom")}
                disabled={theme === "dom"}
                aria-label="Cambiar tema a Dom">
                {texts.config.themes.dom}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
