
import { TurnoRepository } from '../repositories/turno.repository';
import { Turno } from '../models/turno';

export class TurnoService {
  /**
   * Retorna los turnos asociados a un médico específico.
   * @param id_medico - ID del médico
   * @returns Lista de turnos
   */
  static async obtenerTurnosPorMedico(id_medico: number): Promise<Turno[]> {
    if (!id_medico || isNaN(id_medico)) {
      throw new Error('ID de médico inválido');
    }

    return await TurnoRepository.listarPorMedico(id_medico);
  }
}
