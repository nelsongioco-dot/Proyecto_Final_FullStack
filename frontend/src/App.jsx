import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthPage from "./pages/AuthPage";
import TareasPage from "./pages/TareasPage";
import Layout from "./components/Layout";
import AdminPage from "./pages/AdminPage";
import FestivosPage from "./pages/FestivosPage";
import "./styles.css";

function Privada({ children }) {
  const { sesion } = useAuth();
  return sesion ? children : <Navigate to="/login" replace />;
}

function SoloAdmin({ children }) {
    const { sesion } = useAuth();
    return sesion?.usuario?.rol === "admin"
      ? children
      : <Navigate to="/tareas" replace />;
  }

  export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<AuthPage key="login" />} />
        <Route path="/registro" element={<AuthPage key="registro" registro />} />

        <Route element={<Privada><Layout /></Privada>}>
          <Route path="/tareas" element={<TareasPage />} />
          <Route path="/festivos" element={<FestivosPage />} />
          <Route path="/admin" element={<SoloAdmin><AdminPage /></SoloAdmin>} />
        </Route>

        <Route path="*" element={<Navigate to="/tareas" replace />} />
      </Routes>
    </AuthProvider>
  );
}
