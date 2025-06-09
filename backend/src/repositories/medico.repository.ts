import pool from '../config/database';
import { Medico } from '../models/medico';

export class MedicoRepository {
  static async buscarPorIdEspecialidad(idEspecialidad: number): Promise<Medico[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM Medico WHERE especialidad = ?',
      [idEspecialidad]
    );
    return rows as Medico[];
  }
}
