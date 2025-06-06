import { Router } from "express";

const router = Router();

//
router.get("/ola", (_req, res) => {
  res.json({ message: "Hola desde la ruta de medico" });
});

export default router;