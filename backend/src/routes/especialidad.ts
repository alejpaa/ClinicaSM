import {Router} from 'express';
import { listarEspecialidades } from '../controllers/especialidad.controller';
import { listarMedicosPorIdEspecialidad } from '../controllers/medico.controller';
const router = Router();

router.get('/', listarEspecialidades);
router.get('/:idEspecialidad', listarMedicosPorIdEspecialidad);


export default router; 