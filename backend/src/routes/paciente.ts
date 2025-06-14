import { Router } from "express";
import { registrarPaciente,loginPaciente,listarPacientesPorMedico,mostrarPacientePorID, mostrarHistorialCitas,mostrarCitasPendientes,obtenerPacientesubturno } from "../controllers/paciente.controller";
const router = Router();


router.post("/registrar", registrarPaciente);

router.post("/login", loginPaciente);
router.get('/sesion_iniciada/:numero_historia_clinica', mostrarPacientePorID); /*para sacar toda la info del paciente*/
router.get('/medico/:id', listarPacientesPorMedico);

router.get('/paciente/:numero_historia_clinica/historial_citas', mostrarHistorialCitas);
router.get('/paciente/:numero_historia_clinica/citas_pendientes',mostrarCitasPendientes); /*para sacar toda la info del paciente por su numero de historia clinica*/
router.get('/subturno/:id_subturno', obtenerPacientesubturno);

export default router; 