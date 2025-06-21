import { AdmisionService } from '../services/admision.service';
import { Request, Response } from 'express';


export const obtenerDetalleAdmisionPorId = async (req:Request , res:Response) => {
  try {
    const id_admision = req.params.idadmision;
    if (!id_admision) {
      res.status(400).json({ error: 'Falta el parámetro id_admision' });
      return ;
    }
    const detalle = await AdmisionService.obtenerDetalleAdmisionPorId(Number(id_admision));
    if (!detalle) {
       res.status(404).json({ error: 'No se encontró la admisión' });
       return ;
    }
    res.json(detalle);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};