const express = require("express");
const controller = require("../controllers/authController");
const router = express.Router();
router.post("/registro", controller.registrar);
router.post("/login", controller.iniciarSesion);
module.exports = router;
