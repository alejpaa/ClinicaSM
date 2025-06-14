import { Router } from "express";
import { listarTurnosPorMedico} from "../controllers/turno.controller";
const router = Router();

router.get("/:id", listarTurnosPorMedico ); // Ruta para listar turnos por médico

export default router; 