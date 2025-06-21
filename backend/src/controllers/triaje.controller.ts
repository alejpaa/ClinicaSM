import { Request, Response } from 'express';
import { TriajeService } from '../services/triaje.service';

/**
 * Controlador para registrar o actualizar triaje
 */
export const registrarTriaje = async (req: Request, res: Response) => {
  try {
    const id_admision = await TriajeService.procesarTriaje(req.body);
    res.status(200).json({
      message: 'Triaje registrado o actualizado correctamente',
      id_admision
    });
  } catch (error: any) {
    res.status(400).json({
      error: error.message || 'Ocurrió un error al procesar el triaje'
    });
  }
};

/**
 * Controlador para obtener triaje por ID de admisión
 */
export const obtenerTriajePorAdmision = async (req: Request, res: Response) => {
  try {
    const id_admision = Number(req.params.id_admision);

    if (isNaN(id_admision) || id_admision <= 0) {
      res.status(400).json({ error: 'ID de admisión inválido' });
      return;
    }

    const triaje = await TriajeService.obtenerTriajePorAdmision(id_admision);

    if (!triaje) {
       res.status(404).json({ error: 'No se encontró triaje para la admisión' });
      return;
      }

    res.status(200).json(triaje);
  } catch (error: any) {
    res.status(500).json({
      error: error.message || 'Error interno del servidor al obtener el triaje'
    });
  }
};
