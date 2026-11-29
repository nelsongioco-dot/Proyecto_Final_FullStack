"use strict";

const abrirConexion = require("../config/db");

async function estadisticas(req, res) {
  let db;

  try {
    db = await abrirConexion();

    const [datos] = await db.execute(`
      SELECT
        (SELECT COUNT(*) FROM usuarios) AS usuarios,
        (SELECT COUNT(*) FROM tareas) AS tareas,
        (SELECT COUNT(*) FROM tareas WHERE completa = 0) AS pendientes,
        (SELECT COUNT(*) FROM tareas WHERE completa = 1) AS completadas
    `);

    res.json(datos[0]);

  } catch (error) {
    res.status(500).json({
      mensaje: "No se pudieron obtener las estadisticas"
    });
  } finally {
    if (db) await db.end();
  }
}

module.exports = { estadisticas };
