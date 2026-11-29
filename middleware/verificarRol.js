"use strict";

const abrirConexion = require("../config/db");

function verificarRol(...rolesPermitidos) {
  return async (req, res, next) => {
    if (!req.usuario || !req.usuario.id) {
      return res.status(401).json({
        mensaje: "Necesitas iniciar sesion"
      });
    }

    let db;

    try {
      db = await abrirConexion();

      const [usuarios] = await db.execute(
        "SELECT rol FROM usuarios WHERE id = ?",
        [req.usuario.id]
      );

      if (!usuarios.length ||
          !rolesPermitidos.includes(usuarios[0].rol)) {
        return res.status(403).json({
          mensaje: "No tienes permisos para esta operacion"
        });
      }

      req.usuario.rol = usuarios[0].rol;
      next();

    } catch (error) {
      return res.status(500).json({
        mensaje: "Error al verificar permisos"
      });
    } finally {
      if (db) await db.end();
    }
  };
}

module.exports = verificarRol;
