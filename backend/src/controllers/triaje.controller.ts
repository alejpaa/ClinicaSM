import { Request, Response } from 'express';
import { TriajeService } from '../services/triaje.service';

export const registrarTriaje = async (req: Request, res: Response) => {
  try {
    const id_triaje = await TriajeService.procesarTriaje(req.body);
    res.status(200).json({
      message: 'Triaje registrado o actualizado correctamente',
      id_triaje,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
