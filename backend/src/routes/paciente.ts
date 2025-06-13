import { Router } from "express";
import { registrarPaciente,loginPaciente,listarPacientesPorMedico } from "../controllers/paciente.controller";
const router = Router();


router.post("/registrar", registrarPaciente);

router.post("/login", loginPaciente);
router.get('/medico/:id', listarPacientesPorMedico);

export default router; 