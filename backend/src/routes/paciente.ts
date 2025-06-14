import { Router } from "express";
import { registrarPaciente,loginPaciente,listarPacientesPorMedico,mostrarPacientePorID } from "../controllers/paciente.controller";
const router = Router();


router.post("/registrar", registrarPaciente);

router.post("/login", loginPaciente);
router.get('/sesion_iniciada/:numero_historia_clinica', mostrarPacientePorID);
router.get('/medico/:id', listarPacientesPorMedico);

export default router; 