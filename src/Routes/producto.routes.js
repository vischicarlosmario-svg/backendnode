import { Router } from "express";
import { prueba } from "../Controllers/producto.controllers.js";

const router = Router();

//ruta de prueba=> carpeta TEST=>hacemos la peticion GET=> requerir, responder=> funcion flecha
router.route("/test").get(prueba)

export default router;