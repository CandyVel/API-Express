import verificarAdmin from "./middleware/adminMiddleware.js";
import verificarToken from "./middleware/authMiddleware.js";
import authRoutes from "./routes/auth.js";
import usuariosRoutes from "./routes/usuarios.js";
import articulosRoutes from "./routes/articulos.js";
import clientesRoutes from "./routes/clientes.js";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/usuarios", verificarToken, usuariosRoutes);
app.use("/articulos", verificarToken, articulosRoutes);
app.use("/clientes", verificarToken, clientesRoutes);

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.get("/", (req, res) => {
  res.json({
    mensaje: "API REST funcionando correctamente",
    baseDatos: "MongoDB con Mongoose",
  });
});

app.get("/test", (req, res) => {
  res.json({
    mensaje: "Ruta de prueba funcionando",
  });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB conectado correctamente");

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error al conectar con MongoDB:", error);
  });