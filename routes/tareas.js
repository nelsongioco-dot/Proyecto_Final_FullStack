const express = require("express");
const controller = require("../controllers/tareasController");
const verificarToken = require("../middleware/verificarToken");
const router = express.Router();
router.get("/", verificarToken, controller.consultar);
router.post("/", verificarToken, controller.crear);
router.put("/:id", verificarToken, controller.editar);
router.delete("/:id", verificarToken, controller.eliminar);
module.exports = router;
