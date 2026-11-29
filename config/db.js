"use strict";

const mysql = require("mysql2/promise");

function abrirConexion() {
  const usarTLS = process.env.DB_SSL === "true";

  return mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectTimeout: 30000,
    ...(usarTLS ? {
      ssl: {
        rejectUnauthorized: true,
        verifyIdentity: true
      }
    } : {})
  });
}

module.exports = abrirConexion;
