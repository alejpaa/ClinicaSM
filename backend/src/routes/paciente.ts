import { Router } from "express";
import { registrarPaciente } from "../controllers/pacienteController";
import { validarPaciente } from "../middleware/validarRegistroPaciente";

const router = Router();

// Usa el spread operator para pasar cada función del array como middleware individual
router.post("/registrar", registrarPaciente);

export default router; 