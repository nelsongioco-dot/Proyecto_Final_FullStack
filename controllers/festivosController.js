"use strict";

const { obtenerFestivos } = require("../services/festivosService");

async function consultarFestivos(req, res) {
  const anio = req.query.anio ?? new Date().getFullYear();

  if (!/^\d{4}$/.test(String(anio)) ||
      Number(anio) < 2020 || Number(anio) > 2100) {
    return res.status(400).json({
      mensaje: "Selecciona un anio valido"
    });
  }

  try {
    const festivos = await obtenerFestivos(anio);

    res.json({
      anio: Number(anio),
      festivos
    });

  } catch (error) {
    res.status(502).json({
      mensaje: "No se pudieron consultar los dias festivos. Intenta mas tarde."
    });
  }
}

module.exports = { consultarFestivos };
