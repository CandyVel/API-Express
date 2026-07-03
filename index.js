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

/* ===========================
   CONFIGURACIÓN DE CORS
   =========================== */

// Orígenes permitidos (Frontend)
const listaPermitida = [
  "http://10.125.124.62:5500",
  //"http://10.125.124.182:3000",
  //"http://10.125.124.214:5500"
];

// Configuración de CORS
const corsOptions = {
  origin: (origin, callback) => {

    console.log("Origen recibido:", origin);

    // Si la petición NO proviene de un navegador
    // (por ejemplo Postman), se permite.
    if (!origin) {
      return callback(null, false);
    }

    // Si el origen está permitido
    if (listaPermitida.includes(origin)) {
      return callback(null, true);
    }

    // Si no está permitido
    return callback(new Error("Acceso bloqueado por CORS"));
  },

  methods: ["GET", "POST", "PUT", "DELETE"],

  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ]
};

app.use(cors(corsOptions));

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

mongoose.connect(MONGODB_URI)
  .then(() => {

    console.log("MongoDB conectado correctamente");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });

  })
  .catch((error) => {
    console.error("Error al conectar con MongoDB:", error);
  });