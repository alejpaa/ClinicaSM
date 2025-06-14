import pool from '../config/database';
import { SubTurno } from '../models/subturno';

export class SubturnoRepository {

    static async listarPorMedicoYTurno(id_medico: number, id_turno: number): Promise<any[]> {
    const [rows] = await pool.execute(
        `SELECT 
        st.id_sub_turno,
        st.estado,
        st.hora_inicio,
        st.hora_fin,
        p.nombre,
        p.apellido_paterno,
        p.apellido_materno
        FROM Sub_turno st
        JOIN Medico_turno mt ON st.id_medico_turno = mt.id_medico_turno
        LEFT JOIN Admision a ON st.id_sub_turno = a.sub_turno AND a.estado = 'activo'
        LEFT JOIN Paciente p ON p.numero_historia_clinica = a.id_numero_historia_paciente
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
