import { Router } from "express";
import { registrarPaciente,loginPaciente } from "../controllers/pacienteController";
const router = Router();

// Usa el spread operator para pasar cada función del array como middleware individual
router.post("/registrar", registrarPaciente);
router.post("/login", loginPaciente);

export default router; 