import bcrypt from 'bcryptjs';
import { Medico } from '../models/medico';
import { MedicoRepository } from '../repositories/medico.repository';


export class MedicoService {
  static async loginMedico(correo: string, password: string): Promise<Medico | null> {
    const medico = await MedicoRepository.buscarPorCorreo(correo);

    if (!medico) return null;

    const passwordValida = await bcrypt.compare(password, medico.contraseña);
    if (!passwordValida) return null;

    return medico;
  }  
  static async obtenerMedico(id_medico: number): Promise<Medico | null> {
    return await MedicoRepository.buscarPorId(id_medico);
  }

  static async registrarMedico(medico: Medico): Promise<void> {
    if (medico.correo) {
      const existente = await MedicoRepository.buscarPorCorreo(medico.correo);
      if (existente) {
        throw new Error('El correo ya está registrado');
      }
    }

    const hashedPassword = await bcrypt.hash(medico.contraseña, 10);
    medico.contraseña = hashedPassword;

    await MedicoRepository.registrarMedico(medico);
  }
    static async listarCitasPendientes(id_medico: number): Promise<any[]> {
      return await MedicoRepository.obtenerCitasProgramadasMedico(id_medico);
    }
  static async obtenerMedicosPorIdEspecialidad(idEspecialidad: number) {
    return await MedicoRepository.buscarPorIdEspecialidad(idEspecialidad);
  }
  static async obtenerMedicosPorDepartamento(idDepartamento: number) {
    return await MedicoRepository.buscarPorIdDepartamento(idDepartamento);
  }
  static async obtenerPacientesPorDepartamento(id_departamento: number) {
    return await MedicoRepository.obtenerPacientesPorDepartamento(id_departamento);
  }
  static async actualizarMedico(id: number, datos: Partial<Medico>): Promise<void> {
    await MedicoRepository.actualizarMedico(id, datos);
  }
  static async obtenerFechasPorIdMedico(id: number): Promise<any[]> {
    const fechas = await MedicoRepository.obtenerFechasDeTemporada(id);
    if (!fechas || fechas.length === 0) {
      throw new Error('No se encontraron fechas para el médico especificado');
      return [];
    }
    return fechas
  }
}