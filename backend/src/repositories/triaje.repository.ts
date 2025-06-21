import pool from '../config/database';
import { Triaje_upsert } from '../models/Triaje_upsert';

export class TriajeRepository {
  /**
   * Ejecuta el procedimiento almacenado sp_upsert_triaje_por_admision
   * para insertar o actualizar un triaje específico según la admisión dada.
   *
   * @param datos - Objeto con los datos clínicos del triaje y el id_admision
   * @returns id_triaje generado o actualizado
   */
  static async guardarOActualizarTriaje(datos: Triaje_upsert): Promise<number> {
    const {
      id_admision,
      talla,
      peso,
      temperatura,
      presion_arterial,
      frecuencia_cardiaca,
      frecuencia_respiratoria,
      saturacion_oxigeno,
      id_grupo_sanguineo // opcional
    } = datos;

    const [rows] = await pool.query(
      `CALL sp_upsert_triaje_por_admision(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id_admision,
        talla,
        peso,
        temperatura,
        presion_arterial,
        frecuencia_cardiaca,
        frecuencia_respiratoria,
        saturacion_oxigeno,
        id_grupo_sanguineo ?? null
      ]
    );

    const result = Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0][0] : null;

    if (!result || typeof result.id_triaje !== 'number') {
      throw new Error('No se pudo obtener el ID del triaje');
    }

    return result.id_triaje;
  }

  /**
   * Obtiene el triaje más reciente asociado a una admisión.
   *
   * @param id_admision - ID de la admisión
   * @returns Objeto con la información del triaje o null si no existe
   */
  static async obtenerTriajePorAdmision(id_admision: number) {
    const [rows] = await pool.execute(
      `SELECT 
        t.id_triaje,
        t.talla,
        t.peso,
        t.temperatura,
        t.presion_arterial,
        t.frecuencia_cardiaca,
        t.frecuencia_respiratoria,
        t.saturacion_oxigeno,
        gs.nombre AS grupo_sanguineo
      FROM Triaje t
      JOIN Reporte_admision r ON r.id_triaje = t.id_triaje
      JOIN Citas_atendidas ca ON ca.id_cita_atendida = r.id_cita_atendida
      LEFT JOIN Grupo_sanguineo gs ON gs.id_grupo_sanguineo = t.id_grupo_sanguineo
      WHERE ca.id_admision = ?
      ORDER BY r.fecha_reporte DESC
      LIMIT 1`,
      [id_admision]
    );

    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }
}
