import { Request, Response } from 'express';
import {PacienteService} from '../services/paciente.service';
import { generarJWT } from '../middleware/auth/auth.middleware';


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

    // Generar token JWT
    const token = generarJWT(paciente.numero_historia_clinica as number, 'paciente', paciente.nombre);

    // Guardar token en una cookie
    res.cookie('token', token, {
      httpOnly: true, // No accesible desde JavaScript
      secure: process.env.NODE_ENV === 'production', // Solo HTTPS en producción
      signed: true, // Cookie firmada
      maxAge: 24 * 60 * 60 * 1000, // 1 día en milisegundos
      sameSite: 'lax' // Protección contra CSRF
    });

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
    console.log('ID paciente recibido:', idPaciente);

    if (isNaN(idPaciente)) {
      res.status(400).json({ error: 'ID de paciente inválido, no es un numero valido' });
      return;
    }

    const paciente = await PacienteService.listarIndoPaciente(idPaciente);
    console.log('Paciente obtenido del servicio:', paciente);

    if (!paciente) {
      res.status(404).json({ error: 'Paciente no encontrado' });
      return;
    }

    // Crear un objeto limpio sin la contraseña
    const pacienteSeguro = {
      numero_historia_clinica: paciente.numero_historia_clinica,
      dni: paciente.dni,
      correo: paciente.correo,
      nombre: paciente.nombre,
      apellido_paterno: paciente.apellido_paterno,
      apellido_materno: paciente.apellido_materno,
      fecha_nacimiento: paciente.fecha_nacimiento,
      direccion: paciente.direccion,
      telefono: paciente.telefono,
      sexo: paciente.sexo,
      id_grupo_sanguineo: paciente.id_grupo_sanguineo,
      antecedentes_clinicos: paciente.antecedentes_clinicos
    };
    
    console.log('Datos del paciente a enviar:', pacienteSeguro);
    res.status(200).json(pacienteSeguro);
  } catch (error: any) {
    console.error('Error en mostrarPacientePorID:', error);
    res.status(500).json({ error: error.message });
  }
}
export const mostrarHistorialCitas = async (req: Request, res: Response) => {
  try {
    const numero_historia_clinica = Number(req.params.numero_historia_clinica);

    if (isNaN(numero_historia_clinica)) {
      res.status(400).json({ error: 'Número de historia clínica inválido, no es un numero valido' });
      return;
    }

    const historialCitas = await PacienteService.listarHistorialCitas(numero_historia_clinica);

    if (!historialCitas || historialCitas.length === 0) {
      res.status(404).json({ error: 'No se encontraron citas para este paciente' });
      return;
    }

    res.status(200).json(historialCitas);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export const mostrarCitasPendientes = async (req: Request, res: Response) => {
  try {
    const numero_historia_clinica = Number(req.params.numero_historia_clinica);

    if (isNaN(numero_historia_clinica)) {
      res.status(400).json({ error: 'Número de historia clínica inválido, no es un numero valido' });
      return;
    }

    const citasPendientes = await PacienteService.listarCitasPendientes(numero_historia_clinica);

    if (!citasPendientes || citasPendientes.length === 0) {
      res.status(404).json({ error: 'No se encontraron citas pendientes para este paciente' });
      return;
    }

    res.status(200).json(citasPendientes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }

}
export const obtenerPacientesubturno = async (req: Request, res: Response) => {
  try {
    const id_subturno = Number(req.params.id_subturno);

    if (isNaN(id_subturno)) {
      res.status(400).json({ error: 'ID de subturno inválido, no es un numero valido' });
      return;
    }

    const paciente = await PacienteService.obtenerPacienteAsignadoASubturno(id_subturno);

    if (!paciente) {
      res.status(404).json({ error: 'Paciente no encontrado para este subturno' });
      return;
    }

    res.status(200).json(paciente);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export const cerrarSesionPaciente = (req: Request, res: Response) => {
  // Limpiar la cookie del token
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    signed: true
  });
  res.status(200).json({ message: 'Sesión cerrada correctamente' });
};

export const actualizarDatosPaciente = async (req: Request, res: Response) => {
  try {
    const id_paciente = Number(req.params.id_paciente);

    if (isNaN(id_paciente)) {
      res.status(400).json({ error: 'ID de paciente inválido, no es un número válido' });
      return;
    }

    await PacienteService.actualizarDatosPaciente(id_paciente, req.body);

    res.status(200).json({ message: 'Datos del paciente actualizados correctamente' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }};

  export const filtrarProximasCitas = async (req: Request, res: Response) => {
  try {
    const { idPaciente, especialidad, fechaInicio, fechaFin } = req.body;
    console.log("Filtros recibidos:", { idPaciente, especialidad, fechaInicio, fechaFin });

    if (!idPaciente || isNaN(Number(idPaciente))) {
      res.status(400).json({ error: 'ID de paciente inválido' });
      return;
    }

    const citas = await PacienteService.filtrarProximasCitas({
      idPaciente: Number(idPaciente),
      especialidad: especialidad ?? null,
      fechaInicio: fechaInicio ?? null,
      fechaFin: fechaFin ?? null
    });

    console.log("Citas encontradas:", citas);

    if (!citas || citas.length === 0) {
      res.status(404).json({ error: 'No se encontraron citas con los filtros proporcionados' });
      return;
    }

    res.status(200).json(citas);
  } catch (error: any) {
    console.error("Error en filtrarProximasCitas:", error);
    res.status(500).json({ error: error.message });
  }
};
export const obtenerEspecialidadesCitasPendientes = async (req: Request, res: Response) => {
  try {
    const id_paciente = Number(req.params.id_paciente);

    if (isNaN(id_paciente)) {
      res.status(400).json({ error: 'ID de paciente inválido, no es un número válido' });
      return;
    }

    const especialidades = await PacienteService.obtenerEspecialidadesCitasPendientes(id_paciente);

    if (!especialidades || especialidades.length === 0) {
      res.status(404).json({ error: 'No se encontraron especialidades para las citas pendientes' });
      return;
    }

    res.status(200).json(especialidades);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const obtenerMedicosConCitasPendientesPorEspecialidad = async (req: Request, res: Response) => {
  try {
    const id_paciente = Number(req.params.id_paciente);
    let especialidad = req.query.especialidad ? String(req.query.especialidad) : null;
    if (especialidad === "") especialidad = null;

    if (isNaN(id_paciente)) {
      res.status(400).json({ error: 'ID de paciente inválido, no es un número válido' });
      return;
    }

    const medicos = await PacienteService.obtenerMedicosConCitasPendientesPorEspecialidad(id_paciente, especialidad);

    if (!medicos || medicos.length === 0) {
      res.status(404).json({ error: 'No se encontraron médicos para la especialidad seleccionada' });
      return;
    }

    res.status(200).json(medicos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const anularCita = async (req: Request, res: Response): Promise<void> => {
  try {
    const id_cita = Number(req.params.id);

    if (isNaN(id_cita)) {
      res.status(400).json({ error: 'ID de cita inválido' });
      return;
    }

    const fueAnulada = await PacienteService.anularCita(id_cita);

    if (!fueAnulada) {
      res.status(404).json({ error: 'No se pudo anular la cita (ya anulada o inexistente)' });
      return;
    }

    res.status(200).json({ message: 'Cita anulada correctamente' });
  } catch (error: any) {
    console.error('Error al anular cita:', error);
    res.status(500).json({ error: error.message });
  }
};
