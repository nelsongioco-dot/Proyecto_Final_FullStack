require("dotenv").config();

const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const abrirConexion = require("../config/db");

const base = "http://localhost:3000/api";
const sufijo = crypto.randomUUID();
const clave = crypto.randomBytes(16).toString("hex");

const usuario = {
  nombre: "Usuario de pruebas",
  correo: `test-${sufijo}@example.com`,
  contrasena: clave
};

const admin = {
  nombre: "Admin de pruebas",
  correo: `admin-${sufijo}@example.com`,
  contrasena: clave
};

let tokenUsuario;
let tokenAdmin;
let tareaId;

if (process.env.DB_HOST !== "127.0.0.1" ||
    process.env.DB_NAME !== "proyecto_final_fullstack") {
  throw new Error("Las pruebas requieren la base local del proyecto final");
}

async function solicitar(ruta, metodo, estado, token, datos) {
  const respuesta = await fetch(base + ruta, {
    method: metodo,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: datos ? JSON.stringify(datos) : undefined,
    signal: AbortSignal.timeout(20000)
  });

  assert.equal(respuesta.status, estado, ruta);
  return respuesta.json();
}

test("Validar registro y crear cuentas de prueba", async () => {
  await solicitar("/auth/registro", "POST", 400, null, {});

  await solicitar("/auth/registro", "POST", 201, null, {
    ...usuario, rol: "admin"
  });

  await solicitar("/auth/registro", "POST", 201, null, admin);

  const db = await abrirConexion();
  try {
    await db.execute(
      "UPDATE usuarios SET rol = 'admin' WHERE correo = ?",
      [admin.correo]
    );
  } finally {
    await db.end();
  }
});

test("Bloquear registro duplicado y contraseña incorrecta", async () => {
  await solicitar("/auth/registro", "POST", 409, null, usuario);

  await solicitar("/auth/login", "POST", 401, null, {
    correo: usuario.correo,
    contrasena: "incorrecta"
  });
});

test("Autenticacion JWT y prevencion de escalada de privilegios", async () => {
  const u = await solicitar("/auth/login", "POST", 200, null, usuario);
  const a = await solicitar("/auth/login", "POST", 200, null, admin);

  assert.equal(u.usuario.rol, "usuario");
  assert.equal(a.usuario.rol, "admin");
  assert.ok(u.token && a.token);

  tokenUsuario = u.token;
  tokenAdmin = a.token;
});

test("Bloquear acceso sin token o con token invalido", async () => {
  await solicitar("/tareas", "GET", 401);
  await solicitar("/tareas", "GET", 401, "invalido");
});

test("Verificar permisos administrativos", async () => {
  await solicitar("/admin/estadisticas", "GET", 403, tokenUsuario);

  const datos = await solicitar(
    "/admin/estadisticas", "GET", 200, tokenAdmin
  );

  assert.ok("usuarios" in datos && "tareas" in datos);
});

test("Rechazar datos de tareas incorrectos", async () => {
  await solicitar("/tareas", "POST", 400, tokenUsuario, {
    nombre: ""
  });

  await solicitar("/tareas", "POST", 400, tokenUsuario, {
    nombre: "a".repeat(121)
  });
});

test("CRUD - Crear tarea", async () => {
  const datos = await solicitar(
    "/tareas", "POST", 201, tokenUsuario,
    { nombre: "Tarea automatizada" }
  );

  tareaId = datos.tarea.id;
  assert.ok(tareaId);
});

test("CRUD - Consultar tarea", async () => {
  const datos = await solicitar("/tareas", "GET", 200, tokenUsuario);
  assert.ok(datos.some(t => t.id === tareaId));
});

test("CRUD - Actualizar tarea", async () => {
  await solicitar(`/tareas/${tareaId}`, "PUT", 200, tokenUsuario, {
    nombre: "Tarea actualizada",
    completa: true
  });

  const datos = await solicitar("/tareas", "GET", 200, tokenUsuario);
  const tarea = datos.find(t => t.id === tareaId);

  assert.equal(tarea.nombre, "Tarea actualizada");
  assert.equal(Boolean(tarea.completa), true);
});

test("Proteger tareas privadas de otros usuarios", async () => {
  const datos = await solicitar("/tareas", "GET", 200, tokenAdmin);
  assert.ok(!datos.some(t => t.id === tareaId));

  await solicitar(`/tareas/${tareaId}`, "PUT", 404, tokenAdmin, {
    nombre: "Cambio no autorizado",
    completa: true
  });

  await solicitar(`/tareas/${tareaId}`, "DELETE", 404, tokenAdmin);
});

test("CRUD - Eliminar tarea", async () => {
  await solicitar(`/tareas/${tareaId}`, "DELETE", 200, tokenUsuario);

  const datos = await solicitar("/tareas", "GET", 200, tokenUsuario);
  assert.ok(!datos.some(t => t.id === tareaId));
});

test("API externa - Conexion real y validaciones", async () => {
  await solicitar("/festivos?anio=2027", "GET", 401);

  await solicitar(
    "/festivos?anio=1900", "GET", 400, tokenUsuario
  );

  const datos = await solicitar(
    "/festivos?anio=2027", "GET", 200, tokenUsuario
  );

  assert.ok(datos.festivos.length > 0);
});

after(async () => {
  const db = await abrirConexion();

  try {
    await db.execute(
      "DELETE FROM tareas WHERE usuario_id IN (SELECT id FROM usuarios WHERE correo IN (?, ?))",
      [usuario.correo, admin.correo]
    );

    await db.execute(
      "DELETE FROM usuarios WHERE correo IN (?, ?)",
      [usuario.correo, admin.correo]
    );
  } finally {
    await db.end();
  }
});
