import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  usuario: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  rol: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model("Usuario", usuarioSchema);