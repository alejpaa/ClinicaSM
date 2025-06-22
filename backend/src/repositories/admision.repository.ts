import pool from '../config/database';

export class AdmisionRepository {
  static async obtenerDetalleAdmisionPorId(id_admision: number) {
    // Usar la vista vista_detalle_admision_completa para obtener todos los detalles
    const [rows] = await pool.execute(
      `SELECT * FROM vista_detalle_admision_completa WHERE id_admision = ? LIMIT 1`,
      [id_admision]
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }

  static async obtenerHorariosDisponibles(fechaDeseada: String, id_medico: number) {
    // Usar la vista vista_horarios_disponibles para obtener los horarios disponibles
    const [rows] = await pool.execute(
      `CALL obtenerHorariosDisponibles(?,?)`,
      [fechaDeseada, id_medico]
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }
}
