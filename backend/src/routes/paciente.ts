import { Router } from "express";

const router = Router();

//router.post("/registrar", registrarPciente);
router.get("/ola", (_req, res) => {
  res.json({ message: "Hola desde la ruta de paciente" });
});

export default router;