//aqui se hace la configuracion con nuestrabase de datos.
//1ro hacemos la importtacion
import mongoose from "mongoose";

//aqui hacemos la conexion con try catch

try {
    mongoose.connect(process.env.MONGODB).then(() => {
        console.info("Base de datos conectada correctamente.");
    })
} catch (error) {
    console.error(error)
}

export default mongoose;