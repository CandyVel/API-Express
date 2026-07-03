import verificarAdmin from "../middleware/adminMiddleware.js";
import express from "express";
import Cliente from "../models/Cliente.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const clientes = await Cliente.find();
  res.json(clientes);
});

router.get("/:id", async (req, res) => {
  const cliente = await Cliente.findById(req.params.id);
  if (!cliente) return res.status(404).json({ mensaje: "Cliente no encontrado" });
  res.json(cliente);
});

router.post("/", verificarAdmin, async (req, res) => {
  const cliente = new Cliente(req.body);
  await cliente.save();
  res.status(201).json({ mensaje: "Cliente creado", cliente });
});

router.put("/:id", verificarAdmin, async (req, res) => {
  const cliente = await Cliente.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!cliente) return res.status(404).json({ mensaje: "Cliente no encontrado" });
  res.json({ mensaje: "Cliente actualizado", cliente });
});

router.delete("/:id", verificarAdmin, async (req, res) => {
  const cliente = await Cliente.findByIdAndDelete(req.params.id);
  if (!cliente) return res.status(404).json({ mensaje: "Cliente no encontrado" });
  res.json({ mensaje: "Cliente eliminado" });
});

export default router;