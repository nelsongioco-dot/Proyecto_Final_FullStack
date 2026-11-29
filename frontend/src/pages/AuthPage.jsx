import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ registro = false }) {
  const { iniciarSesion, registrar } = useAuth();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      if (registro) {
        await registrar(nombre.trim(), correo.trim(), contrasena);
      }

      await iniciarSesion(correo.trim(), contrasena);
      navigate("/tareas", { replace: true });
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-intro">
        <div className="logo">✓</div>
        <h1>Mi Organizador</h1>
        <h2>Organiza tu tiempo.<br />Cumple tus metas.</h2>
        <p>Administra tus pendientes y planifica tus actividades en un solo lugar.</p>
      </section>

      <section className="auth-panel">
        <form className="auth-card" onSubmit={enviar}>
          <h2>{registro ? "Crear cuenta" : "Bienvenido de nuevo"}</h2>
          <p>{registro ? "Comienza a organizar tus tareas" : "Inicia sesión para continuar"}</p>

          {registro && (
            <label>
              Nombre
              <input value={nombre} onChange={e => setNombre(e.target.value)}
                required maxLength={100} autoComplete="name" />
            </label>
          )}

          <label>
            Correo electrónico
            <input type="email" value={correo}
              onChange={e => setCorreo(e.target.value)}
              required autoComplete="email" />
          </label>

          <label>
            Contrasena
            <input type="password" value={contrasena}
              onChange={e => setContrasena(e.target.value)}
              minLength={registro ? 8 : 1} required
              autoComplete={registro ? "new-password" : "current-password"} />
          </label>

          {error && <div className="error" role="alert">{error}</div>}

          <button disabled={cargando}>
            {cargando ? "Procesando..." : registro ? "Crear cuenta" : "Iniciar sesión"}
          </button>

          <p className="auth-link">
            {registro ? "¿Ya tienes una cuenta? " : "¿No tienes una cuenta? "}
            <Link to={registro ? "/login" : "/registro"}>
              {registro ? "Inicia sesión" : "Regístrate"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
