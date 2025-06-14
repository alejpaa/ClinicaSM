import { Request, Response } from 'express';
import { TurnoService } from '../services/turno.service';

export const listarTurnosPorMedico = async (req: Request, res: Response) => {
  try {
    const id_medico = Number(req.params.id);


    const turnos = await TurnoService.obtenerTurnosPorMedico(id_medico);
    res.status(200).json(turnos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
