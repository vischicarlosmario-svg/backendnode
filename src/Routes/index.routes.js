import { Router } from "express";
import productos from "/.producto.routes.js"

const router = Router ();

router.use("/.productos", productos);

export default router;