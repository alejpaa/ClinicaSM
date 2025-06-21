import { Router } from 'express';
import { obtenerDetalleAdmisionPorId } from '../controllers/admision.controller';

const router = Router();

router.get('/obteneradmsion/:idadmision', obtenerDetalleAdmisionPorId);

export default router;
