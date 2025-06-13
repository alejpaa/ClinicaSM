import { Router } from 'express';
import { registrarTriaje } from '../controllers/triaje.controller';

const router = Router();

// Ruta para procesar (insertar o actualizar) triaje por admisión
router.post('/registrar', registrarTriaje);

export default router;