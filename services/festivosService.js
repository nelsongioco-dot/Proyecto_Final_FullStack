"use strict";

async function obtenerFestivos(anio) {
  const year = Number(anio);

  if (!Number.isInteger(year) || year < 2020 || year > 2100) {
    throw new Error("Anio no valido");
  }

  const url = `https://nagerholidays.com/api/v4/Holidays/MX/${year}`;

  const respuesta = await fetch(url, {
    signal: AbortSignal.timeout(10000)
  });

  if (!respuesta.ok) {
    throw new Error("Servicio externo no disponible");
  }

  const datos = await respuesta.json();

  if (!Array.isArray(datos) || !datos.every(d =>
    d && typeof d.date === "string" &&
    typeof d.name === "string" &&
    d.countryCode === "MX"
  )) {
    throw new Error("Respuesta de la API no valida");
  }

  return datos.map(dia => ({
    fecha: dia.date,
    nombre: dia.name,
    nacional: dia.nationalHoliday === true
  }));
}

module.exports = { obtenerFestivos };
