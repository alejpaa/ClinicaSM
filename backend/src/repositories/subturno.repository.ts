import pool from '../config/database';
import { SubTurno } from '../models/subturno';

export class SubturnoRepository {

  static async listarPorMedicoYTurno(id_medico: number, id_turno: number): Promise<SubTurno[]> {
    const [rows] = await pool.execute(
      `SELECT st.*
       FROM Sub_turno st
       INNER JOIN Medico_turno mt ON st.id_medico_turno = mt.id_medico_turno
       WHERE mt.id_medico = ? AND mt.id_turno = ?`,
      [id_medico, id_turno]
    );

    return rows as SubTurno[];
  }


  static async actualizarEstadoSubturno(id_sub_turno: number, nuevoEstado: 'disponible' | 'ocupado'): Promise<void> {
    await pool.execute(
      `UPDATE Sub_turno SET estado = ? WHERE id_sub_turno = ?`,
      [nuevoEstado, id_sub_turno]
    );
  }
}
