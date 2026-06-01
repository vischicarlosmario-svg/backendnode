import mongoose, { Schema } from "mongoose";

const productoEsquema = new Schema({
    nombreProducto: {
        type: String,
        minLength: 2,
        maxLength: 20,
        required: true,
        unique: true
    },
    precio: {
        type: Number,
        nim: 100,
        max: 10000,
        required: true
    },
    categoria: {
        type: String,
        enum: ["Acompañamiento",
            "Bebidas"
        ]
    },
    descripcionBreve: {
        type: String,
        minLength: 5,
        maxLength: 500,
        required: true
    },
    descripcionAmplia: {
        type: String,
        minLength: 10,
        maxLength: 500,
        required: true
    },
    imagen: {
        type: String,
        require: true

    }
},
    {
        timestamps: true
    }
)

const Producto = mongoose.model("producto", productoEsquema);

export default Producto;