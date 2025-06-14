import { Request, Response } from 'express';
import { SubturnoService } from '../services/subturno.service';

export const listarSubturnosPorMedicoYTurno = async (req: Request, res: Response) => {
  try {
    const { id_medico, id_turno } = req.body;

    if (isNaN(id_medico) || isNaN(id_turno)) {
      res.status(400).json({ error: 'ID de médico o turno inválido' });
      return;
    }

    const subturnos = await SubturnoService.obtenerSubturnosPorMedicoYTurno(
      Number(id_medico),
      Number(id_turno)
    );

    res.status(200).json(subturnos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const cambiarEstadoSubturno = async (req: Request, res: Response) => {
  try {
    const id_sub_turno = Number(req.params.id_sub_turno);
    const { nuevoEstado } = req.body;

    if (isNaN(id_sub_turno)) {
      res.status(400).json({ error: 'ID de subturno inválido' });
      return;
    }

    if (!['disponible', 'ocupado'].includes(nuevoEstado)) {
      res.status(400).json({ error: 'Estado inválido. Debe ser "disponible" u "ocupado".' });
      return;
    }

    await SubturnoService.cambiarEstadoSubturno(id_sub_turno, nuevoEstado);
    res.status(200).json({ message: 'Estado actualizado correctamente' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
