import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validarPaciente =
  (req: Request, res: Response, next: NextFunction) => {
    // Definición de las validaciones
    next();
  }
;