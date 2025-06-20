import {Router} from 'express';
import { listarMedicosPorDepartamento } from '../controllers/medico.controller';
const router = Router();

router.get('/:idDepartamento', listarMedicosPorDepartamento);


export default router; 