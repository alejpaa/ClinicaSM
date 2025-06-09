import { Router } from "express";
import { registrarPaciente,loginPaciente } from "../controllers/paciente.controller";
const router = Router();


router.post("/registrar", registrarPaciente);

router.post("/login", loginPaciente);

export default router; 