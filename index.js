import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/auth.js";
import usuariosRoutes from "./routes/usuarios.js";
import articulosRoutes from "./routes/articulos.js";
import clientesRoutes from "./routes/clientes.js";

import verificarToken from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();

/* ===========================
   CONFIGURACIÓN DE CORS
   =========================== */

const listaPermitida = [
  "http://10.125.124.182:5500" // Frontend del cliente autorizado
];

const corsOptions = {
  origin: (origin, callback) => {

    console.log("=================================");
    console.log("Origin recibido:", origin);
    console.log("=================================");

    // Permitir Postman, HTTPie y cURL
    if (!origin) {
      return callback(null, true);
    }

    // Permitir únicamente los orígenes autorizados
    if (listaPermitida.includes(origin)) {
      return callback(null, true);
    }

    console.log("Origen bloqueado:", origin);

    return callback(new Error("Acceso bloqueado por CORS"));
  },

  methods: ["GET", "POST", "PUT", "DELETE"],

  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ],

  credentials: true
};

app.use(cors(corsOptions));

/* ===========================
   MIDDLEWARE
   =========================== */

app.use(express.json());

/* ===========================
   RUTAS
   =========================== */

app.use("/auth", authRoutes);

app.use("/usuarios", verificarToken, usuariosRoutes);
app.use("/articulos", verificarToken, articulosRoutes);
app.use("/clientes", verificarToken, clientesRoutes);

/* ===========================
   RUTAS DE PRUEBA
   =========================== */

app.get("/", (req, res) => {
  res.json({
    mensaje: "API REST funcionando correctamente",
    baseDatos: "MongoDB con Mongoose"
  });
});

app.get("/test", (req, res) => {
  res.json({
    mensaje: "Ruta de prueba funcionando"
  });
});

/* ===========================
   CONEXIÓN A MONGODB
   =========================== */

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB conectado correctamente");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error al conectar con MongoDB:", error);
  });