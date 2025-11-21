import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

// Lista de temas permitidos
const availableThemes = ["light", "dark", "dom"];

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Cargar desde localStorage si existe
    const savedTheme = localStorage.getItem("theme");

    // Validar que sea un tema permitido
    if (savedTheme && availableThemes.includes(savedTheme)) {
      return savedTheme;
    }

    return "light"; // Tema por defecto
  });

  const switchTheme = (themeName) => {
    if (availableThemes.includes(themeName)) {
      setTheme(themeName);
      localStorage.setItem("theme", themeName); // Guardar en navegador
    } else {
      console.warn(`El tema "${themeName}" no existe.`);
    }
  };

  // Aplicar el tema al <body> (opcional y útil)
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, switchTheme, availableThemes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
