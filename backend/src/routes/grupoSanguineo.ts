import { Router } from "express";
import { listarGruposSanguineos } from "../controllers/grupoSanguineo.controller";

const router = Router();

router.get("/",listarGruposSanguineos)

export default router;