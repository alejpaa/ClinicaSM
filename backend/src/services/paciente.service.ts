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
  
}