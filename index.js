import Server from "./src/Server/Config.js";
import router from "./src/producto.routes.js"

const server = new Server();

//agregamos las rutas
server.app.use("/api", router )

//escuche al puerto en cuestion
server.listen();
