import { useLanguage } from "../context/useLang";
import "../styles/login.css";

export default function Login() {
  const { texts } = useLanguage();

  return (<><nav className="topbar">
        {" "}
        <h2 className="logo">WorkflowApp</h2>
      </nav>
    <div className="login-container">
      

      <div className="login-card">
        <h2 className="login-title">{texts.login.welcome}</h2>
        <p className="login-subtitle">Inicia sesión para continuar</p>

        <div className="input-group">
          <input type="email" placeholder="" id="email" />
          <label htmlFor="email">Correo electrónico</label>
        </div>

        <div className="input-group">
          <input type="password" placeholder=" " name="password" />
          <label htmlFor="password">Contraseña</label>
        </div>

        <button className="login-btn">Ingresar</button>

        <p className="small-text">¿Olvidaste tu contraseña?</p>
      </div>
    </div></>
  );
}
