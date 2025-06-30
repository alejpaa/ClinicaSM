import pool from '../config/database';
import { Especialidad } from '../models/especialidad';

export class EspecialidadRepository {
  static async crear(especialidad: Especialidad): Promise<void> {
    const { nombre, concepto, IMG, id_departamento } = especialidad;
    await pool.execute(
      `INSERT INTO Especialidad (nombre, concepto, IMG, id_departamento) VALUES (?, ?, ?, ?)`,
      [nombre, concepto ?? null, IMG ?? null, id_departamento ?? null]
    );
  }

  static async getAllEspecialiades(limit?: number): Promise<Especialidad[]> {
    let query = `SELECT * FROM Especialidad`;
    
    // Si se proporciona un límite, agregarlo a la consulta
    if (limit !== undefined && limit > 0) {
      query += ` LIMIT ${limit}`;
    }

    console.log("Ejecutando consulta:", query);

    const [rows] = await pool.execute(query);
    return rows as Especialidad[];
  }
} 