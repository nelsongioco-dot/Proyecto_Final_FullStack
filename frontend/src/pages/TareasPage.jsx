import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function TareasPage() {
  const { sesion, cerrarSesion } = useAuth();
  const [tareas, setTareas] = useState([]);
  const [nombre, setNombre] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ocupado, setOcupado] = useState(false);

  function manejarError(e) {
    if (e.status === 401) cerrarSesion();
    else setError(e.message);
  }

  async function cargar() {
    const datos = await api("/tareas", {
      token: sesion.token
    });
    setTareas(datos);
  }

  useEffect(() => {
    cargar().catch(manejarError);
  }, [sesion.token]);

  async function operar(accion, texto) {
    setError("");
    setMensaje("");
    setOcupado(true);

    try {
      await accion();
      await cargar();
      setMensaje(texto);
    } catch (e) {
      manejarError(e);
    } finally {
      setOcupado(false);
    }
  }

  async function guardar(e) {
    e.preventDefault();

    if (!nombre.trim()) {
      setError("Escribe el nombre de la tarea.");
      return;
    }

    await operar(async () => {
      await api(editando ? `/tareas/${editando.id}` : "/tareas", {
        method: editando ? "PUT" : "POST",
        token: sesion.token,
        body: JSON.stringify({
          nombre: nombre.trim(),
          ...(editando ? { completa: Boolean(editando.completa) } : {})
        })
      });

      setNombre("");
      setEditando(null);
    }, editando ? "Tarea actualizada." : "Tarea agregada.");
  }

  function cambiarEstado(tarea) {
    operar(() => api(`/tareas/${tarea.id}`, {
      method: "PUT",
      token: sesion.token,
      body: JSON.stringify({
        nombre: tarea.nombre,
        completa: !tarea.completa
      })
    }), "Estado actualizado.");
  }

  function eliminar(tarea) {
    if (!window.confirm("¿Deseas eliminar esta tarea?")) return;

    operar(async () => {
      await api(`/tareas/${tarea.id}`, {
        method: "DELETE",
        token: sesion.token
      });

      if (editando?.id === tarea.id) {
        setEditando(null);
        setNombre("");
      }
    }, "Tarea eliminada.");
  }

  const completadas = tareas.filter(t => t.completa).length;
  const pendientes = tareas.length - completadas;

  const visibles = tareas.filter(t => {
    const coincide = t.nombre.toLowerCase()
      .includes(busqueda.toLowerCase());

    return coincide && (
      filtro === "todas" ||
      (filtro === "pendientes" && !t.completa) ||
      (filtro === "terminadas" && t.completa)
    );
  });

  return (
    <main className="dashboard">
      <header className="page-header">
        <div>
          <span className="eyebrow">MI ORGANIZADOR</span>
          <h1>Mis tareas</h1>
          <p>Hola, {sesion.usuario.nombre}. Organiza tus pendientes.</p>
        </div>
      </header>

      <section className="stats">
        <article className="stat">
          <span>Total de tareas</span>
          <strong>{tareas.length}</strong>
        </article>
        <article className="stat pending">
          <span>Pendientes</span>
          <strong>{pendientes}</strong>
        </article>
        <article className="stat completed">
          <span>Terminadas</span>
          <strong>{completadas}</strong>
        </article>
      </section>

      <section className="panel">
        <h2>{editando ? "Editar tarea" : "Nueva tarea"}</h2>

        <form className="task-form" onSubmit={guardar}>
          <input
            aria-label="Nombre de la tarea"
            placeholder="Ej. Estudiar programación"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            maxLength={120}
            required
          />
          <button disabled={ocupado}>
            {editando ? "Guardar cambios" : "+ Agregar tarea"}
          </button>

          {editando && (
            <button type="button" className="secondary"
              onClick={() => {
                setEditando(null);
                setNombre("");
              }}>
              Cancelar
            </button>
          )}
        </form>

        {error && <div className="error" role="alert">{error}</div>}
        {mensaje && <div className="success" role="status">{mensaje}</div>}
      </section>

      <section className="panel">
        <h2>Mis pendientes</h2>

        <input
          aria-label="Buscar tareas"
          placeholder="Buscar una tarea..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
        />

        <div className="filters">
          {["todas", "pendientes", "terminadas"].map(f => (
            <button key={f}
              className={filtro === f ? "active" : "secondary"}
              aria-pressed={filtro === f}
              onClick={() => setFiltro(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {visibles.length === 0 && (
          <p className="empty">No hay tareas para mostrar.</p>
        )}

        {visibles.map(tarea => (
          <article className="task-row" key={tarea.id}>
            <input
              type="checkbox"
              aria-label={`Cambiar estado de ${tarea.nombre}`}
              checked={Boolean(tarea.completa)}
              disabled={ocupado}
              onChange={() => cambiarEstado(tarea)}
            />

            <span className={tarea.completa ? "done" : ""}>
              {tarea.nombre}
            </span>

            <div className="task-actions">
              <button className="secondary" disabled={ocupado}
                onClick={() => {
                  setEditando(tarea);
                  setNombre(tarea.nombre);
                }}>
                Editar
              </button>

              <button className="danger" disabled={ocupado}
                onClick={() => eliminar(tarea)}>
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
