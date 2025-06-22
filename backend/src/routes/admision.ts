import { Router } from 'express';
import { obtenerDetalleAdmisionPorId } from '../controllers/admision.controller';
import { obtenerHorariosDisponibles } from '../controllers/admision.controller';

const router = Router();

router.get('/obteneradmsion/:idadmision', obtenerDetalleAdmisionPorId);
router.get('/obtenerhorarios/:idmedico/:fechadeseada', obtenerHorariosDisponibles);

export default router;
