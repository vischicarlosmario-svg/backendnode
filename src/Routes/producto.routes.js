import {  Router } from "express";

const router = Router();

//ruta de prueba=> carpeta TEST=>hacemos la peticion GET=> requerir, responder=> funcion flecha
router.route("/test").get((req, res)=>{
    console.log("prueba desde elcontrolador")
    //res=responder  sed=mensaje desde el controlado
    res.send("desde el controlador")
})

export default router;