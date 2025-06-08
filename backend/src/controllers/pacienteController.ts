import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { crearPaciente, buscarPacientePorCorreo } from '../services/pacienteService';
import { Paciente } from '../interfaces/paciente';

export const registrarPaciente = async (req: Request, res: Response) => {
  try {
    const paciente: Paciente = req.body;
    paciente.contraseña = await bcrypt.hash(paciente.contraseña, 10);

    await crearPaciente(paciente);

    res.status(201).json({ message: 'Paciente registrado correctamente' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const loginPaciente = async (req: Request, res: Response) => {
  try {
    const { correo, password } = req.body;
    const paciente = await buscarPacientePorCorreo(correo);
    if (!paciente) {
      res.status(401).json({ error: 'Credenciales incorrectas' });
      return;
    }
    // Compara la contraseña en texto plano con el hash de la base de datos
    const passwordValida = await bcrypt.compare(password, paciente.contraseña);
    if (!passwordValida) {
      res.status(401).json({ error: 'Credenciales incorrectas' });
      return;
    }
    res.status(200).json({ message: 'Inicio de sesión exitoso', paciente });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};