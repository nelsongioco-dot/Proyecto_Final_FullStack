const test = require("node:test");
const assert = require("node:assert/strict");
const { obtenerFestivos } = require("../services/festivosService");

test("Consulta correcta de dias festivos", async (t) => {
  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    json: async () => [{
      date: "2027-01-01",
      name: "New Year's Day",
      countryCode: "MX",
      nationalHoliday: true
    }]
  }));

  const datos = await obtenerFestivos(2027);

  assert.equal(datos.length, 1);
  assert.equal(datos[0].fecha, "2027-01-01");
  assert.equal(datos[0].nacional, true);
});

test("Rechazar un anio incorrecto", async () => {
  await assert.rejects(
    obtenerFestivos(1900), /Anio no valido/
  );
});

test("Detectar servicio externo no disponible", async (t) => {
  t.mock.method(globalThis, "fetch", async () => ({
    ok: false,
    status: 503
  }));

  await assert.rejects(
    obtenerFestivos(2027), /Servicio externo no disponible/
  );
});

test("Detectar respuesta incorrecta", async (t) => {
  t.mock.method(globalThis, "fetch", async () => ({
    ok: true,
    json: async () => ({ error: "Datos incorrectos" })
  }));

  await assert.rejects(
    obtenerFestivos(2027), /Respuesta de la API no valida/
  );
});

test("Detectar error de conexion", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Error de conexion");
  });

  await assert.rejects(
    obtenerFestivos(2027), /Error de conexion/
  );
});
