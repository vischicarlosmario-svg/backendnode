import express from "express";
import morgan from "morgan";
import cors from "cors";
//modulo nativo
import { dirname } from "path";
import { fileURLToPath } from "url";
import "./dbConfig.js";


export default class Server {
    constructor() {
        //invocamos a express y guardamos en app(props)
        this.app = express();
        //configuramos el puerto en .env o nos envia a puerto 3001
        this.port = process.env.PORT || 3001;
        //ejecuta el metodo middleware
        this.middlewares();
    }

    middlewares() {
        //nos permite conexiones remotas cuando este en produccion
        this.app.use(cors());
        //nos permite interpretar los datos ue lleguen en la solicitud en formato json
        this.app.use(express.json());
        //morgan nos ayuda con los datos extra en la terminal(para programadores)
        this.app.use(morgan("dev"));

        const __dirname = dirname(fileURLToPath(import.meta.url));
        console.log(__dirname);

        //hacemos del archivo estatico
        this.app.use(express.static(__dirname + "/../../public"));

    }
    //metodo para escuchar el puerto 3000 o 3001
    listen() {
        this.app.listen(this.port, () => console.info(`el servidor se esta ejecutndo en http://localhost: ${this.port}`));
    }
}