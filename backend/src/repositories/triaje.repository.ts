import pool from '../config/database';
import { Triaje_upsert } from '../models/Triaje_upsert';

export class TriajeRepository {
  /**
   * Ejecuta el procedimiento almacenado sp_upsert_triaje_sin_DDL
   * para insertar o actualizar un triaje según la admisión dada.
   *
   * @param datos - Objeto con la información clínica del triaje
   * @returns id_triaje generado o actualizado
   */

  static async guardarOActualizarTriaje(datos: Triaje_upsert): Promise<number> {
    const {
      id_admision,
      peso,
      temperatura,
      presion_arterial,
      frecuencia_cardiaca,
      frecuencia_respiratoria,
      saturacion_oxigeno
    } = datos;

    const [rows] = await pool.query(
      `CALL sp_upsert_triaje_sin_DDL(?, ?, ?, ?, ?, ?, ?)`,
      [
        id_admision,
        peso,
        temperatura,
        presion_arterial,
        frecuencia_cardiaca,
        frecuencia_respiratoria,
        saturacion_oxigeno
      ]
    );

    // `rows` es un array anidado: [ [ { id_triaje: number } ], ... ]
    const result = Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0][0] : null;

    if (!result || typeof result.id_triaje !== 'number') {
      throw new Error('No se pudo obtener el ID del triaje');
    }

    return result.id_triaje;
  }
}
