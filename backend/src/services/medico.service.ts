import { MedicoRepository } from '../repositories/medico.repository';

export class MedicoService {
  static async obtenerMedicosPorIdEspecialidad(idEspecialidad: number) {
    return await MedicoRepository.buscarPorIdEspecialidad(idEspecialidad);
  }
}