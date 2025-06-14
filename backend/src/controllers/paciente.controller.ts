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
export const listarPacientesPorMedico = async (req: Request, res: Response) => {
  try {
    const id_medico = Number(req.params.id);

    if (isNaN(id_medico)) {
      res.status(400).json({ error: 'ID de médico inválido' });
      return;
    }

    const pacientes = await PacienteService.listarPacientesPorMedico(id_medico);

    const pacientesSeguros = pacientes.map(({ contraseña, ...resto }) => resto);

    res.status(200).json(pacientesSeguros);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const mostrarPacientePorID = async (req: Request, res: Response) => {
  try {
    const idPaciente = Number(req.params.numero_historia_clinica);

    if (isNaN(idPaciente)) {
      res.status(400).json({ error: 'ID de paciente inválido, no es un numero valido' });
      return;
    }

    const paciente = await PacienteService.listarIndoPaciente(idPaciente);

    if (!paciente) {
      res.status(404).json({ error: 'Paciente no encontrado' });
      return;
    }

    // enviamos datos sin la contraseña
    const { contraseña, ...pacienteSeguro } = paciente;
    res.status(200).json(pacienteSeguro);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
