import mongoose from "mongoose";

const articuloSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  },
  precio: {
    type: Number,
    required: true
  },
  stock: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model("Articulo", articuloSchema);