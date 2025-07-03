import { Request,Response } from "express";
import { EspecialidadService } from "../services/especialidad.service";

export const listarEspecialidades = async (req: Request, res: Response) => {
  try {
    // Obtener el límite desde query params, con valor por defecto
    const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
    console.log("Límite recibido:", limit);
    // Validar que el límite sea un número positivo si se proporciona
    if (limit !== undefined && (isNaN(limit) || limit <= 0)) {
      res.status(400).json({ 
        error: "El parámetro 'limite' debe ser un número positivo" 
      });
      return;
    }
    
    const especialidades = await EspecialidadService.obtenerEspecialidades(limit);
    res.status(200).json(especialidades);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}