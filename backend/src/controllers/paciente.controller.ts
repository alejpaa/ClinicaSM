import { Request, Response } from 'express';
import {PacienteService} from '../services/paciente.service';


export const registrarPaciente = async (req:Request, res:Response) => {
  try {
    await PacienteService.registrarPaciente(req.body);
    res.status(201).json({ message: 'Paciente registrado correctamente' });
  } catch (error:any) {
    res.status(400).json({ error: error.message });
  }
};

export const loginPaciente = async (req: Request, res: Response) => {
  try {
    const { correo, password } = req.body;
    const paciente = await PacienteService.loginPaciente(correo, password);

    if (!paciente) {
      res.status(401).json({ error: 'Credenciales incorrectas' });
      return;
    }

    // enviamos datos sin la contraseña
    const { contraseña, ...pacienteSeguro } = paciente;
    res.status(200).json({ message: 'Inicio de sesión exitoso', paciente: pacienteSeguro });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};