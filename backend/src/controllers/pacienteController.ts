import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { crearPaciente } from '../services/pacienteService';
import { Paciente } from '../interfaces/paciente';

export const registrarPaciente = async (req: Request, res: Response) => {
  try {
    const paciente: Paciente = req.body;
    paciente.password = await bcrypt.hash(paciente.password, 10);

    await crearPaciente(paciente);

    res.status(201).json({ message: 'Paciente registrado correctamente' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};