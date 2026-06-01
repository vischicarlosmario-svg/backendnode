import Server from "./src/Server/Config.js";
import router from "./src/Routes/index.routes.js"

const server = new Server();

//agregamos las rutas
server.app.use("/api", router)

//escuche al puerto en cuestion
server.listen();
// vischicarlosmario_db_user
// qOyfqJZPnBFpnOCw
// mongodb+srv://vischicarlosmario_db_user:qOyfqJZPnBFpnOCw@clustervischi.tmfnqsw.mongodb.net/