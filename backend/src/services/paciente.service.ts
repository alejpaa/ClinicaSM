import { Paciente } from '../models/paciente';
import { PacienteRepository } from '../repositories/paciente.repository';
import bcrypt from 'bcryptjs';

export class PacienteService {
  static async registrarPaciente(paciente: Paciente) {
    // Lógica de negocio: hashear contraseña antes de guardar
    paciente.contraseña = await bcrypt.hash(paciente.contraseña, 10);
    await PacienteRepository.crear(paciente);
  }

  static async loginPaciente(correo: string, password: string): Promise<Paciente | null> {
    const paciente = await PacienteRepository.buscarPorCorreo(correo);
    if (!paciente) return null;
    const passwordValida = await bcrypt.compare(password, paciente.contraseña);
    return passwordValida ? paciente : null;
  }

  static async listarPacientesPorMedico(id_medico: number): Promise<Paciente[]> {
    return await PacienteRepository.listarPorMedico(id_medico);
  }

  static async listarIndoPaciente(idPaciente : number): Promise<Paciente | null> {
    return await PacienteRepository.buscarPacientePorId(idPaciente);
  }

  static async listarHistorialCitas(numero_historia_clinica: number): Promise<any[]> {
    return await PacienteRepository.obtenerHistorialCitas(numero_historia_clinica);
  }

  static async listarCitasPendientes(numero_historia_clinica: number): Promise<any[]> {
    return await PacienteRepository.obtenerCitasProgramadas(numero_historia_clinica);
  }
  static async listarPacientes(): Promise<Paciente[]> {
    return await PacienteRepository.listar();
  }
  static async obtenerPacienteAsignadoASubturno(id_sub_turno: number): Promise<{ nombre: string, apellido_paterno: string, apellido_materno: string } | null> {
    const paciente = await PacienteRepository.obtenerPacientesubturno(id_sub_turno);

    if (!paciente) return null;

    const datos = {
      nombre: paciente.nombre,
      apellido_paterno: paciente.apellido_paterno,
      apellido_materno: paciente.apellido_materno
    };

    return datos;
  }

  static async actualizarDatosPaciente(
  id_paciente: number,
  datos: {
    correo: string,
    contraseña: string,
    nombre: string,
    apellido_paterno: string,
    apellido_materno: string,
    direccion: string,
    telefono: string,
    id_tipo_sangre: number
  }
): Promise<void> {
  // Si quieres hashear la contraseña antes de actualizar:
  if (datos.contraseña) {
    datos.contraseña = await bcrypt.hash(datos.contraseña, 10);
  }
  await PacienteRepository.actualizarDatosPaciente(id_paciente, datos);
}

static async filtrarProximasCitas(filtros: {
  idPaciente: number,
  especialidad?: string | null,
  fechaInicio?: string | null,
  fechaFin?: string | null
}): Promise<any[]> {
  return await PacienteRepository.filtrarProximasCitas(filtros);
}


static async obtenerEspecialidadesCitasPendientes(id_paciente: number): Promise<{ id_especialidad: number, nombre: string }[]> {
  return await PacienteRepository.obtenerEspecialidadesCitasPendientes(id_paciente);
}
static async obtenerMedicosConCitasPendientesPorEspecialidad(
  id_paciente: number,
  especialidad: string | null
): Promise<{ id_medico: number, nombre_completo: string }[]> {
  return await PacienteRepository.obtenerMedicosConCitasPendientesPorEspecialidad(id_paciente, especialidad);
}

static async anularCita(id_cita: number): Promise<boolean> {
  return await PacienteRepository.anularCita(id_cita);
}

}