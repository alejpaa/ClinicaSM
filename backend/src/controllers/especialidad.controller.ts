import { Request,Response } from "express";
import { EspecialidadService } from "../services/especialidad.service";

export const listarEspecialidades = async (req: Request, res: Response) => {
  try {
    const especialidades = await EspecialidadService.obtenerEspecialidades();
    res.status(200).json(especialidades);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}