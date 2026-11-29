require("dotenv").config();
const abrirConexion = require("./config/db");

async function probarConexion() {
  try {
    const db = await abrirConexion();
    console.log("Conexion exitosa con MySQL");
    await db.end();
  } catch (error) {
    console.error("Error al conectar:", error.message);
    process.exitCode = 1;
  }
}

probarConexion();
