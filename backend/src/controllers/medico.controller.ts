import { Request, Response } from 'express';
import { MedicoService } from '../services/medico.service';

export const listarMedicosPorIdEspecialidad = async (req: Request, res: Response) => {
  try {
    const idEspecialidad = Number(req.params.idEspecialidad);
    if (isNaN(idEspecialidad)) {
      res.status(400).json({ error: 'ID de especialidad inválido' });
      return;
    }
    const medicos = await MedicoService.obtenerMedicosPorIdEspecialidad(idEspecialidad);
    res.json(medicos);
  } catch (error: any) {    
    res.status(500).json({ error: error.message });
  }
};
export const obtenerMedico = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }

    const medico = await MedicoService.obtenerMedico(id);

    if (!medico) {
      res.status(404).json({ error: 'Médico no encontrado' });
      return;
    }
     
    // Excluir contraseña antes de responder
    const { contraseña, ...medicoSeguro } = medico;
    res.status(200).json(medicoSeguro);

  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const registrarMedico = async (req: Request, res: Response) => {
  try {
    await MedicoService.registrarMedico(req.body);
    res.status(201).json({ message: 'Médico registrado correctamente' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
export const mostrarCitasPendientesMedico = async (req: Request, res: Response) => {
  try {
    const id_medico = Number(req.params.id_medico);

    if (isNaN(id_medico)) {
      res.status(400).json({ error: 'ID de médico inválido' });
      return;
    }

    const citas = await MedicoService.listarCitasPendientes(id_medico);

    if (!citas || citas.length === 0) {
      res.status(404).json({ mensaje: 'No hay citas activas futuras para este médico' });
      return;
    }

    res.status(200).json(citas);
  } catch (error: any) {
    console.error("Error al obtener citas pendientes del médico:", error);
    res.status(500).json({ error: error.message });
  }
};
export const loginMedico = async (req: Request, res: Response) => {
  try {
    const { correo, password } = req.body;
    const medico = await MedicoService.loginMedico(correo, password);

    if (!medico) {
      res.status(401).json({ error: 'Credenciales incorrectas' });
      return;
    }

    // Se retorna la información sin la contraseña
    const { contraseña, ...medicoSeguro } = medico;
    res.status(200).json({ message: 'Inicio de sesión exitoso', medico: medicoSeguro });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
export const listarMedicosPorDepartamento = async (req: Request, res: Response) => {
  try {
    const idDepartamento = Number(req.params.idDepartamento);
    if (isNaN(idDepartamento)) {
      res.status(400).json({ error: 'ID de departamento inválido' });
      return;
    }
    const medicos = await MedicoService.obtenerMedicosPorDepartamento(idDepartamento);
    // Excluir contraseña de cada médico
    const medicosSinContraseña = medicos.map(({ contraseña, ...rest }) => rest);
    res.json(medicosSinContraseña);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
export const actualizarMedico = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return ;
    }
    const datosActualizados = req.body;
    await MedicoService.actualizarMedico(id, datosActualizados);
    res.status(200).json({ message: 'Médico actualizado correctamente' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
export const obtenerPacientesPorDepartamento = async (req: Request, res: Response) => {
  try {
    const idDepartamento = Number(req.params.idDepartamento);
    if (isNaN(idDepartamento)) {
      res.status(400).json({ error: 'ID de departamento inválido' });
      return ;
    }
    const pacientes = await MedicoService.obtenerPacientesPorDepartamento(idDepartamento);
    res.status(200).json(pacientes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
export const obtenerFechasPorIdMedico = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.idMedico);
    if (isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }
    const fechas = await MedicoService.obtenerFechasPorIdMedico(id);
    res.json(fechas);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};