import { Router } from 'express';
import { registrarTriaje, obtenerTriajePorAdmision } from '../controllers/triaje.controller';

const router = Router();

router.post('/registrar', registrarTriaje);

router.get('/por-admision/:id_admision', obtenerTriajePorAdmision);

export default router;