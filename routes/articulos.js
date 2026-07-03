import verificarAdmin from "../middleware/adminMiddleware.js";
import express from "express";
import Articulo from "../models/Articulo.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const articulos = await Articulo.find();
  res.json(articulos);
});

router.get("/:id", async (req, res) => {
  const articulo = await Articulo.findById(req.params.id);
  if (!articulo) return res.status(404).json({ mensaje: "Artículo no encontrado" });
  res.json(articulo);
});

router.post("/", verificarAdmin, async (req, res) => {
  const articulo = new Articulo(req.body);
  await articulo.save();
  res.status(201).json({ mensaje: "Artículo creado", articulo });
});

router.put("/:id", verificarAdmin, async (req, res) => {
  const articulo = await Articulo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!articulo) return res.status(404).json({ mensaje: "Artículo no encontrado" });
  res.json({ mensaje: "Artículo actualizado", articulo });
});

router.delete("/:id", verificarAdmin, async (req, res) => {
  const articulo = await Articulo.findByIdAndDelete(req.params.id);
  if (!articulo) return res.status(404).json({ mensaje: "Artículo no encontrado" });
  res.json({ mensaje: "Artículo eliminado" });
});

export default router;