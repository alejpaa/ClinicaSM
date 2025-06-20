import { Router } from 'express';
import {  obtenerDetalleAdmisionPorId } from '../controllers/admision.controller';

const router = Router();

router.get('/detalle-por-id', obtenerDetalleAdmisionPorId);

export default router;
