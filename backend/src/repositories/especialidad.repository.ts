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

  static async getAllEspecialiades(): Promise<Especialidad[]> {
    const [rows] = await pool.execute(`SELECT * FROM Especialidad`);
    return rows as Especialidad[];
  }
}