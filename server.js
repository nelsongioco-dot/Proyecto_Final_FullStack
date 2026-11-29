"use strict";

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const produccion = process.env.NODE_ENV === "production";

app.disable("x-powered-by");

if (!produccion) {
  app.use(cors());
}

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ estado: "ok" });
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/tareas", require("./routes/tareas"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/festivos", require("./routes/festivos"));

app.use("/api", (req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada"
  });
});

if (produccion) {
  const frontend = path.join(__dirname, "frontend", "dist");

  app.use(express.static(frontend));

  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(frontend, "index.html"));
  });
} else {
  app.use(express.static(path.join(__dirname, "public")));

  app.get("/", (req, res) => {
    res.json({
      mensaje: "Servidor del Gestor de Tareas funcionando"
    });
  });
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor funcionando en puerto ${PORT}`);
});
