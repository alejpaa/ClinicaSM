import pool from '../config/database';
import {Grupo_sanguineo} from '../models/grupo_sanguineo';

export class SangreRepository {

  // Método para crear un grupo sanguíneo en la base de datos
  static async crear(sangre: Grupo_sanguineo): Promise<void> {
    const { nombre } = sangre;

    await pool.execute(
      `INSERT INTO GrupoSanguineo (nombre) VALUES (?)`,
      [nombre]
    );
  }


  // Método para listar todos los grupos sanguíneos
  static async listar(): Promise<Grupo_sanguineo[]> {
    const [rows] = await pool.execute(`SELECT * FROM Grupo_sanguineo`);
    return rows as Grupo_sanguineo[];
  }
}