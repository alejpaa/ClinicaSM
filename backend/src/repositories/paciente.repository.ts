import pool from '../config/database';
import { Paciente } from '../models/paciente';

export class PacienteRepository {

  //Metodo crear un paciente en la base de datos
  static async crear(paciente: Paciente): Promise<void> {
    const {
      dni, correo, contraseña, nombre, apellido_paterno,apellido_materno,
      fecha_nacimiento, direccion, telefono, sexo,
      id_grupo_sanguineo, antecedentes_clinicos
    } = paciente;

    await pool.execute(
      `INSERT INTO Paciente (
        dni, correo, contraseña, nombre, apellido_paterno,apellido_materno, fecha_nacimiento,
        direccion, telefono, sexo, id_grupo_sanguineo, antecedentes_clinicos
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)`,
      [
        dni,
        correo ?? null,
        contraseña,
        nombre,
        apellido_paterno,
        apellido_materno,
        fecha_nacimiento,
        direccion ?? null,
        telefono ?? null,
        sexo ?? null,
        id_grupo_sanguineo ?? null,
        antecedentes_clinicos ?? null
      ]
    );
  }

  static async buscarPorCorreo(correo: string): Promise<Paciente | null> {
    const [rows] = await pool.execute(
      `SELECT * FROM Paciente WHERE correo = ?`,
      [correo]
    );
    if (Array.isArray(rows) && rows.length > 0) {
      return rows[0] as Paciente;
    }
    return null;
  }

  static async listar(): Promise<Paciente[]> {
    const [rows] = await pool.execute(`SELECT * FROM Paciente`);
    return rows as Paciente[];
  }
}