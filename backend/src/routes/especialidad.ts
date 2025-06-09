import {Router} from 'express';
import { listarEspecialidades } from '../controllers/especialidad.controller';

const router = Router();

router.get('/', listarEspecialidades);

export default router; 