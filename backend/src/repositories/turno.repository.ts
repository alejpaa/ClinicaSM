import pool from '../config/database';
import { Turno } from '../models/turno';

export class TurnoRepository {
  /**
   * Lista los turnos asignados a un médico
   * @param id_medico - ID del médico
   * @returns Lista de turnos
   */
  static async listarPorMedico(id_medico: number): Promise<Turno[]> {
    const [rows] = await pool.execute(
      `SELECT t.*
       FROM Medico_turno mt
       JOIN Turno t ON mt.id_turno = t.id_turno
       WHERE mt.id_medico = ?`,
      [id_medico]
    );

    return rows as Turno[];
  }
}
