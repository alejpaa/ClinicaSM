import { Request, Response } from 'express';
import { GrupoSanguineoService } from '../services/grupoSanguineo.service';

export const listarGruposSanguineos = async (req: Request, res: Response) => {
  try {
    const gruposSanguineos = await GrupoSanguineoService.listarGruposSanguineos();
    res.json(gruposSanguineos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}