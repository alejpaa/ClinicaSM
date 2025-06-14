import { Router } from 'express';
import { listarSubturnosPorMedicoYTurno, cambiarEstadoSubturno } from '../controllers/subturno.controller';

const router = Router();

router.post('/listar', listarSubturnosPorMedicoYTurno);
router.patch('/:id_sub_turno/estado', cambiarEstadoSubturno);

export default router;
