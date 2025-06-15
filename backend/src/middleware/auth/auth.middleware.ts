import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Extender el tipo Request para incluir el usuario autenticado
declare global {
  namespace Express {
    interface Request {
      usuario?: {
        id: number;
        tipo: 'paciente' | 'medico';
        nombre: string;
      };
    }
  }
}

// Configuración para JWT
const JWT_SECRET: string = process.env.JWT_SECRET || 'tu_secreto_jwt_seguro';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

// Función para generar un token JWT
export const generarJWT = (id: number, tipo: 'paciente' | 'medico', nombre: string): string => {
  return jwt.sign(
    { id, tipo,nombre },
    JWT_SECRET as string,
    { expiresIn: JWT_EXPIRES_IN } as jwt.SignOptions
  );
};

// Middleware para verificar autenticación
export const verificarAuth = (req: Request, res: Response, next: NextFunction): void => {
  try {
    // Obtener el token de la cookie firmada
    const token = req.signedCookies['token'];
    
    if (!token) {
      res.status(401).json({ error: 'No autorizado - No hay token' });
      return;
    }

    // Verificar el token
    const decoded = jwt.verify(token, JWT_SECRET as string) as { id: number, tipo: 'paciente' | 'medico' , nombre: string};
    
    // Guardar la información del usuario en el request para uso posterior
    req.usuario = decoded;
    
    next();
  } catch (error) {
    res.status(401).json({ error: 'Token inválido o expirado' });
  }
};

// Middleware para verificar rol de paciente
export const verificarPaciente = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.usuario) {
    res.status(401).json({ error: 'No autorizado' });
    return;
  }
  
  if (req.usuario.tipo !== 'paciente') {
    res.status(403).json({ error: 'Acceso denegado - Solo para pacientes' });
    return;
  }
  
  next();
};

// Middleware para verificar rol de médico
export const verificarMedico = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.usuario) {
    res.status(401).json({ error: 'No autorizado' });
    return;
  }
  
  if (req.usuario.tipo !== 'medico') {
    res.status(403).json({ error: 'Acceso denegado - Solo para médicos' });
    return;
  }
  
  next();
};

// Middleware para cerrar sesión
export const cerrarSesion = (_req: Request, res: Response): void => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    signed: true
  });
  res.status(200).json({ message: 'Sesión cerrada correctamente' });
};
