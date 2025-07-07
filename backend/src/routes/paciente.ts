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
  actualizarDatosPaciente,
  obtenerEspecialidadesCitasPendientes,
  obtenerMedicosConCitasPendientesPorEspecialidad
} from "../controllers/paciente.controller";
import { verificarAuth, verificarPaciente } from "../middleware/auth/auth.middleware";
import { filtrarProximasCitas } from "../controllers/paciente.controller";
import { anularCita } from "../controllers/paciente.controller";



const router = Router();

// Rutas públicas
router.post("/registrar", registrarPaciente);
router.post("/login", loginPaciente);
router.post("/logout", cerrarSesionPaciente);

// Rutas protegidas por autenticación
router.get('/sesion_iniciada/:numero_historia_clinica', verificarAuth, verificarPaciente, mostrarPacientePorID);
router.get('/historial_citas/:numero_historia_clinica', verificarAuth, verificarPaciente, mostrarHistorialCitas);
router.get('/citas_pendientes/:numero_historia_clinica', verificarAuth, verificarPaciente, mostrarCitasPendientes);
router.get('/especialidades_citas_pendientes/:id_paciente',verificarAuth,verificarPaciente,obtenerEspecialidadesCitasPendientes);
router.get('/medicos_citas_pendientes/:id_paciente',verificarAuth,verificarPaciente,obtenerMedicosConCitasPendientesPorEspecialidad);
// ruta para actualizar datos del paciente
router.put('/actualizar/:id_paciente', verificarAuth, verificarPaciente, actualizarDatosPaciente);
router.post('/filtrarProximasCitas', verificarAuth, verificarPaciente, filtrarProximasCitas);
router.put('/cita/anular/:id', verificarAuth, verificarPaciente, anularCita);
// Rutas para médicos que acceden a datos de pacientes
router.get('/medico/:id', listarPacientesPorMedico);
router.get('/subturno/:id_subturno', obtenerPacientesubturno);

export default router;