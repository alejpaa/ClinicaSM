import { Router } from 'express';
import { obtenerDetalleAdmisionPorId } from '../controllers/admision.controller';
import { obtenerHorariosDisponibles } from '../controllers/admision.controller';
import { sacarCita } from '../controllers/admision.controller';

const router = Router();

router.get('/obteneradmsion/:idadmision', obtenerDetalleAdmisionPorId);
router.get('/obtenerhorarios/:idmedico/:fechadeseada', obtenerHorariosDisponibles);
router.post('/sacarcita', sacarCita);

export default router;
