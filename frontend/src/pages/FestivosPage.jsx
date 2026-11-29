import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function FestivosPage() {
  const { sesion, cerrarSesion } = useAuth();
  const [anio, setAnio] = useState(new Date().getFullYear());
  const [festivos, setFestivos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    let activo = true;

    setCargando(true);
    setError("");
    setMensaje("");
    setFestivos([]);

    api(`/festivos?anio=${anio}`, {
      token: sesion.token
    }).then(datos => {
      if (activo) setFestivos(datos.festivos);
    }).catch(e => {
      if (!activo) return;
      if (e.status === 401) cerrarSesion();
      else setError(e.message);
    }).finally(() => {
      if (activo) setCargando(false);
    });

    return () => { activo = false; };
  }, [anio, sesion.token]);

  function formatoFecha(fecha) {
    return new Intl.DateTimeFormat("es-MX", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(new Date(fecha + "T00:00:00Z"));
  }

  async function agregar(dia) {
    setError("");
    setMensaje("");
    setOcupado(true);

    try {
      await api("/tareas", {
        method: "POST",
        token: sesion.token,
        body: JSON.stringify({
          nombre: `Planificar: ${dia.nombre} (${dia.fecha})`.slice(0, 120)
        })
      });

      setMensaje("Fecha agregada correctamente a Mis tareas.");
    } catch (e) {
      if (e.status === 401) cerrarSesion();
      else setError(e.message);
    } finally {
      setOcupado(false);
    }
  }

  return (
    <main className="dashboard">
      <header className="page-header">
        <span className="eyebrow">PLANIFICACIÓN</span>
        <h1>Días festivos de México</h1>
        <p>Consulta fechas importantes y organiza tus actividades.</p>
      </header>

      <section className="panel">
        <div className="holiday-controls">
          <div>
            <h2>Calendario de días festivos</h2>
            <p>Información proporcionada por Nager.Date.</p>
          </div>

          <label>
            Seleccionar año
            <select value={anio}
              onChange={e => setAnio(Number(e.target.value))}>
              {Array.from({ length: 11 }, (_, i) => 2025 + i)
                .map(a => <option key={a}>{a}</option>)}
            </select>
          </label>
        </div>

        {error && <div className="error" role="alert">{error}</div>}
        {mensaje && <div className="success" role="status">{mensaje}</div>}

        {cargando && <p>Consultando días festivos...</p>}

        {!cargando && !error && festivos.length === 0 && (
          <p>No hay fechas disponibles.</p>
        )}

        {festivos.map(dia => (
          <article className="holiday-row"
            key={`${dia.fecha}-${dia.nombre}`}>

            <div className="holiday-icon">📅</div>

            <div className="holiday-info">
              <strong>{dia.nombre}</strong>
              <small>{formatoFecha(dia.fecha)}</small>
              <small>
                {dia.nacional ? "Nacional" : "No nacional"}
              </small>
            </div>

            <button className="secondary"
              disabled={ocupado}
              onClick={() => agregar(dia)}>
              + Agregar a mis tareas
            </button>
          </article>
        ))}
      </section>

      <p className="api-source">
        Fuente de información:{" "}
        <a href="https://nagerholidays.com"
          target="_blank" rel="noreferrer">Nager.Date</a>
      </p>
    </main>
  );
}
