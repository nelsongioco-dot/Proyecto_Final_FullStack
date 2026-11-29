"use strict";

const express = require("express");
const verificarToken = require("../middleware/verificarToken");
const controller = require("../controllers/festivosController");

const router = express.Router();

router.get("/", verificarToken, controller.consultarFestivos);

module.exports = router;
