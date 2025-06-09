import { Request, Response } from 'express';
import { MedicoService } from '../services/medico.service';

export const listarMedicosPorIdEspecialidad = async (req: Request, res: Response) => {
  try {
    const idEspecialidad = Number(req.params.idEspecialidad);
    if (isNaN(idEspecialidad)) {
      res.status(400).json({ error: 'ID de especialidad inválido' });
      return;
    }
    const medicos = await MedicoService.obtenerMedicosPorIdEspecialidad(idEspecialidad);
    res.json(medicos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};