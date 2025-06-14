
import { TurnoRepository } from '../repositories/turno.repository';
import { Turno } from '../models/turno';

export class TurnoService {

  static async obtenerTurnosPorMedico(id_medico: number): Promise<Turno[]> {
    if (!id_medico || isNaN(id_medico)) {
      throw new Error('ID de médico inválido');
    }

    return await TurnoRepository.listarPorMedico(id_medico);
  }
}
