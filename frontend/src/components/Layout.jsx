import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { sesion, cerrarSesion } = useAuth();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2>✓ Mi Organizador</h2>

        <div className="profile">
          <strong>{sesion.usuario.nombre}</strong>
          <small>
            {sesion.usuario.rol === "admin"
              ? "Administrador" : "Usuario regular"}
          </small>
        </div>

        <nav>
          <NavLink to="/tareas">Mis tareas</NavLink>
          <NavLink to="/festivos">Días festivos</NavLink>
  {sesion.usuario.rol === "admin" && (
    <NavLink to="/admin">Administración</NavLink>
  )}
        </nav>

        <button className="logout" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </aside>

      <Outlet />
    </div>
  );
}
