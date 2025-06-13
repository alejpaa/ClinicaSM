import { Router } from "express";
import { registrarMedico, loginMedico } from '../controllers/medico.controller';

const router = Router();

//Ruta de Prueba
router.get('/', (req, res) => {
  res.send('Ruta de médicos funcionando correctamente');
});
router.post('/registrar', registrarMedico);
router.post('/login', loginMedico);

export default router;