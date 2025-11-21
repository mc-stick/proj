import "../styles/cards.css";
import { useTheme } from "../context/themeContext";
import { useLanguage } from "../context/useLang";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { theme } = useTheme();
  const { texts} = useLanguage();

  return (
    <div className={`dashboard-page ${theme}`}>
      <div className="container">
        <h1 className="dashboard-title">{texts.dashboard.dashTitle}</h1>

        <div className="card-grid">
          <Link to="/find" className="card-hover">
            <h3>📄 {texts.dashboard.mydocs}</h3>
            <p>{texts.dashboard.mydocs_description}</p>
          </Link>

          <div className="card-hover">
            <h3>⏳ {texts.dashboard.pending}</h3>
            <p>{texts.dashboard.pending_description}</p>
          </div>

          <Link to="/newdoc" className="card-hover">
            <h3>📤 {texts.dashboard.NEwDoc}</h3>
            <p>{texts.dashboard.NewDocs_description}</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
