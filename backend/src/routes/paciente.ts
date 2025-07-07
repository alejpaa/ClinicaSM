import { Router } from "express";
import { 
  registrarPaciente, 
  loginPaciente, 
  listarPacientesPorMedico, 
  mostrarPacientePorID, 
  mostrarHistorialCitas, 
  mostrarCitasPendientes, 
  obtenerPacientesubturno,
  cerrarSesionPaciente,
  actualizarDatosPaciente
} from "../controllers/paciente.controller";
import { verificarAuth, verificarPaciente } from "../middleware/auth/auth.middleware";

const router = Router();

// Rutas públicas
router.post("/registrar", registrarPaciente);
router.post("/login", loginPaciente);
router.post("/logout", cerrarSesionPaciente);

// Rutas protegidas por autenticación
router.get('/sesion_iniciada/:numero_historia_clinica', verificarAuth, verificarPaciente, mostrarPacientePorID);
router.get('/historial_citas/:numero_historia_clinica', verificarAuth, verificarPaciente, mostrarHistorialCitas);
router.get('/citas_pendientes/:numero_historia_clinica', verificarAuth, verificarPaciente, mostrarCitasPendientes);
// ruta para actualizar datos del paciente
router.put('/actualizar/:id_paciente', verificarAuth, verificarPaciente, actualizarDatosPaciente);

// Rutas para médicos que acceden a datos de pacientes
router.get('/medico/:id', listarPacientesPorMedico);
router.get('/subturno/:id_subturno', obtenerPacientesubturno);

export default router;