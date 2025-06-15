import { SubTurno } from "../models/subturno";
import { SubturnoRepository } from "../repositories/subturno.repository";

export class SubturnoService {

  static async obtenerSubturnosPorMedicoYTurno(id_medico: number, id_turno: number): Promise<SubTurno[]> {
    return await SubturnoRepository.listarPorMedicoYTurno(id_medico, id_turno);
  }


  static async cambiarEstadoSubturno(id_sub_turno: number, nuevoEstado: 'disponible' | 'ocupado'): Promise<void> {
    return await SubturnoRepository.actualizarEstadoSubturno(id_sub_turno, nuevoEstado);
  }
}
