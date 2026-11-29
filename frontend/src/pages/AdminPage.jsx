import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function AdminPage() {
  const { sesion, cerrarSesion } = useAuth();
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/admin/estadisticas", {
      token: sesion.token
    }).then(setDatos).catch(e => {
      if (e.status === 401) cerrarSesion();
      else setError(e.message);
    });
  }, [sesion.token]);

  return (
    <main className="dashboard">
      <header className="page-header">
        <span className="eyebrow">ACCESO ADMINISTRATIVO</span>
        <h1>Panel de administración</h1>
        <p>Consulta las estadísticas generales del sistema.</p>
      </header>

      {error && <div className="error" role="alert">{error}</div>}

      {!datos && !error && <p>Cargando estadísticas...</p>}

      {datos && (
        <section className="stats admin-stats">
          <article className="stat">
            <span>Usuarios registrados</span>
            <strong>{datos.usuarios}</strong>
          </article>
          <article className="stat">
            <span>Total de tareas</span>
            <strong>{datos.tareas}</strong>
          </article>
          <article className="stat pending">
            <span>Tareas pendientes</span>
            <strong>{datos.pendientes}</strong>
          </article>
          <article className="stat completed">
            <span>Tareas completadas</span>
            <strong>{datos.completadas}</strong>
          </article>
        </section>
      )}

      <section className="panel">
        <h2>Seguridad y privacidad</h2>
        <p>Las estadísticas son generales. Las tareas personales
        de cada usuario permanecen privadas.</p>
      </section>
    </main>
  );
}
