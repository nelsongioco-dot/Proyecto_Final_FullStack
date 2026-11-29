"use strict";

const express = require("express");
const verificarToken = require("../middleware/verificarToken");
const verificarRol = require("../middleware/verificarRol");
const controller = require("../controllers/adminController");

const router = express.Router();

router.get(
  "/estadisticas",
  verificarToken,
  verificarRol("admin"),
  controller.estadisticas
);

module.exports = router;
