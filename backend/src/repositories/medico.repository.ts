import pool from '../config/database';
import { Medico } from '../models/medico';

export class MedicoRepository {
  // Método para crear un médico en la base de datos
  static async registrarMedico(medico: Medico): Promise<void> {
    const {
      nombre,
      apellido,
      especialidad,
      colegiatura,
      telefono,
      correo,
      contraseña,
      id_departamento,
      rol_departamento = 'Medico Regular' // Valor por defecto si no se proporciona
    } = medico;

    await pool.execute(
      `INSERT INTO Medico (
        nombre, apellido, especialidad, colegiatura, telefono, correo,
        contraseña, id_departamento, rol_departamento
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        apellido,
        especialidad,
        colegiatura,
        telefono ?? null,
        correo ?? null,
        contraseña,
        id_departamento ?? null,
        rol_departamento
      ]
    );
  }
  static async buscarPorId(id_medico: number): Promise<Medico | null> {
    const [rows] = await pool.execute(
      `SELECT 
        Medico.id_medico,
        Medico.nombre AS nombre_medico,
        Medico.apellido,
        Medico.colegiatura,
        Medico.telefono,
        Medico.correo,
        Medico.rol_departamento,
        Medico.id_departamento,
        Departamento.nombre AS nombre_departamento,
        Especialidad.id_especialidad,
        Especialidad.nombre AS nombre_especialidad,
        Especialidad.concepto AS concepto_especialidad
    FROM Medico
    LEFT JOIN Departamento ON Medico.id_departamento = Departamento.id_departamento
    INNER JOIN Especialidad ON Medico.especialidad = Especialidad.id_especialidad
    WHERE Medico.id_medico = ?`,
      [id_medico]
    );

    if (Array.isArray(rows) && rows.length > 0) {
      return rows[0] as Medico;
    }

    return null;
  }
  
  static async buscarPorCorreo(correo: string): Promise<Medico | null> {
    const [rows] = await pool.execute(
      `SELECT * FROM Medico WHERE correo = ?`,
      [correo]
    );
    if (Array.isArray(rows) && rows.length > 0) {
      return rows[0] as Medico;
    }
    return null;
  }
  static async buscarPorIdEspecialidad(idEspecialidad: number): Promise<Medico[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM Medico WHERE especialidad = ?',
      [idEspecialidad]
    );
    return rows as Medico[];
  }
  
  static obtenerCitasProgramadasMedico = async (id : number): Promise<any[]> => {
  const [rows] = await pool.execute(
    `CALL obtener_proximas_citasM(?);`,
    [id]
  );
  if (Array.isArray(rows) && rows.length > 0) {
    return rows[0] as any[];
  }
  return [];
}
}
