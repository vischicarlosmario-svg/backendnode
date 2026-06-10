import { Router } from "express";
import { borrarProductoId, crearProducto, editarProductoId, obtenerProducto, prueba } from "../Controllers/producto.controllers.js";

const router = Router();

//ruta de prueba=> carpeta TEST=>hacemos la peticion GET=> requerir, responder=> funcion flecha
router.route("/test").get(prueba)

router.route('/').post(crearProducto)

router.route('/:id').get(obtenerProducto).delete(borrarProductoId)

router.route('/').get(obtenerProducto).put(editarProductoId)

export default router;