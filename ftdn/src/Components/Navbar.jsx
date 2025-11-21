import { useLanguage } from "../context/useLang";
import { useTheme } from "../context/themeContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/layout.css";

export default function Navbar() {
  const { texts } = useLanguage();
  const { theme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`navbar ${theme}`}>
      <h2 className="logo">{texts.navbar.title}</h2>

      {/* Botón hamburguesa para móviles */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/dashboard">{texts.navbar.dashboard}</Link>
        <Link to="/documents">{texts.navbar.docs}</Link>
        <Link to="/approvals">{texts.navbar.aproves}</Link>
        <Link to="/config">{texts.navbar.config}</Link>
      </div>
    </nav>
  );
}
