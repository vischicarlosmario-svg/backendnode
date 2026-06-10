import Producto from "../Modules/producto.js"

export const prueba = (req, res) => {
    console.log("prueba desde elcontrolador")
    //res=responder  sed=mensaje desde el controlado
    res.send("desde el controlador")
}

export const crearProducto = async (req, res) => {
    try {
        console.log(res);
        const productoNuevo = new Producto(req.body);
        await productoNuevo.save();
        res.status(201).json({ mensaje: "El producto fue creado exitosamente" });
    } catch (error) {
        console.error(error);
        //Error interno del servior.
        res.status(500).json({ mensaje: "Ocurrio un error al listar un producto" });
    }
}

export const listarProducto = async (req, res) => {
    try {
        console.log(res);
        const productoBuscado = await Producto.find();
        res.status(201).json(productos);
    } catch (error) {
        console.error(error);
        //Error interno del servior.
        res.status(500).json({ mensaje: "Ocurrio un error al listar un producto" });
    }
}

export const obtenerProducto = async (req, res) => {
    try {
        console.log(req.parm.id)
        const productoBuscado = await Producto.findById(req.params.id);
        if (!productoBuscado) {
            return res.status(404).json({ mensaje: "No se encontro el producto" })
        }
        res.status(200).json(productoBuscado)
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Ocurrio un error al listar el producto" })
    }
}

export const borrarProductoId = async (req, res) => {
    try {
        const productoBuscado = await Producto.findByIdAndDelete(req.params.id);
        if (!productoBuscado) {
            return res.status(404).json({ mensaje: "El producto fue eliminado correctamente" })
        }
        return res.status(200).json({ mensaje: "El producto fue eliminado correctamente" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Ocurrio un error, no se pudo eliminar el producto" })
    }
}

export const editarProductoId = async (req, res) => {
    try {
        const productoBuscado = await Producto.findByIdAndUpdate(req.params.id, req.body);
        if (!productoBuscado) {
            return res.status(404).json({ mensaje: "El producto fue editado correctamente" })
        }
        return res.status(200).json({ mensaje: "El producto fue eliditado correctamente" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Ocurrio un error al editar el producto" })

    }
}