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
  static async registrarMedico(medico: Medico): Promise<void> {
    // Verificar que el correo no esté duplicado (si se usa)
    if (medico.correo) {
      const existente = await MedicoRepository.buscarPorCorreo(medico.correo);
      if (existente) {
        throw new Error('El correo ya está registrado');
      }
    }

    // Hashear la contraseña antes de guardar
    const hashedPassword = await bcrypt.hash(medico.contraseña, 10);
    medico.contraseña = hashedPassword;

    await MedicoRepository.crear(medico);
  }
  static async obtenerMedicosPorIdEspecialidad(idEspecialidad: number) {
    return await MedicoRepository.buscarPorIdEspecialidad(idEspecialidad);
  }
}