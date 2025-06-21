import { Router } from "express";
import { registrarMedico, loginMedico, obtenerMedico, mostrarCitasPendientesMedico, listarMedicosPorIdEspecialidad, actualizarMedico, obtenerPacientesPorDepartamento, obtenerFechasPorIdMedico } from '../controllers/medico.controller';

const router = Router();

//Ruta de Prueba 

router.post('/login', loginMedico);
router.post('/registrar', registrarMedico);

router.get('/citas_pendientes/:id_medico', mostrarCitasPendientesMedico );
router.get('/:id', async (req, res) => {
  try {
    await obtenerMedico(req, res);
  } catch (error) {
    console.error('Error en la ruta /:id:', error);
    const mensaje = error instanceof Error ? error.message : String(error);
    res.status(500).json({ error: 'Error interno en la ruta', detalle: mensaje });
  }
});
router.put('/editarMedico/:id', actualizarMedico);
router.get('/pacientes/departamento/:idDepartamento', obtenerPacientesPorDepartamento);
router.get('/fechasDisponibles/:idMedico', obtenerFechasPorIdMedico);

export default router;