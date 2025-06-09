import { Router } from "express";

const router = Router();

//Ruta de Prueba
router.get("/ola", (_req, res) => {
  res.json({ message: "Hola desde la ruta de medico" });
});
router.get("/", (_req, res) => {
  res.json({ message: "Ho de medico" });
});

export default router;