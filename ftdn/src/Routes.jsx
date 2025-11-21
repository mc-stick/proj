import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";

import Approvals from "./pages/approvals";
import DocumentDetail from "./pages/DocDetail";
import Navbar from "./Components/Navbar";
import { Settings } from "./pages/settings";
import { useTheme } from "./context/themeContext";

import './styles/routes.css'
import DocumentSearch from "./pages/Mydocs";
import UploadDocument from "./pages/newDoc";
import FormTemplate from "./pages/FormTemplate";

// --- Simulación de autenticación ---
const isAuthenticated = () => {
  return localStorage.getItem("token") !== null;
};

// --- Wrapper para rutas protegidas ---
function RequireAuth({ children }) {
  console.log("auth");
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function RoutesIndex() {
  const location = useLocation();
  const { theme } = useTheme();
  // Rutas donde NO debe aparecer el navbar
  const hideNavbar = location.pathname === "/login";

  return (
    <>{!hideNavbar && <Navbar />}
    <div className={`dashboard-page ${theme}`}>
      

      <Routes>
        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />

        {/* Rutas privadas */}
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          }
        />

        <Route
          path="/documents"
          element={
            <RequireAuth>
              <Documents />
            </RequireAuth>
          }
        />

        <Route
          path="/newdoc"
          element={
            <RequireAuth>
              <UploadDocument />
            </RequireAuth>
          }
        />

        {/* eliminar template form */}
        <Route
          path="/formtemp"
          element={
            <RequireAuth>
              <FormTemplate />
            </RequireAuth>
          }
        />

        <Route
          path="/documents/:id"
          element={
            <RequireAuth>
              <DocumentDetail />
            </RequireAuth>
          }
        />

        <Route
          path="/approvals"
          element={
            <RequireAuth>
              <Approvals />
            </RequireAuth>
          }
        />
        <Route
          path="/config"
          element={
            <RequireAuth>
              <Settings/>
            </RequireAuth>
          }
        />
        <Route
          path="/find"
          element={
            <RequireAuth>
              <DocumentSearch/>
            </RequireAuth>
          }
        />

        {/* Redirecciones */}
        <Route
          path="*"
          element={
            isAuthenticated() ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
    </>
  );
}
