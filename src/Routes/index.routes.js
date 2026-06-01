import { Router } from "express";
import productosRoutes from "./producto.routes.js"

const router = Router ();

router.use("/productos", productosRoutes);

export default router;