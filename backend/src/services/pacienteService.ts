// Este archivo contiene las consultas que se haran a la base de datos
import pool from '../config/database';
import { Paciente } from '../interfaces/paciente';

export async function crearPaciente(paciente: Paciente) {
  const {
    dni,
    correo,
    contraseña,
    nombre,
    apellido,
    fecha_nacimiento,
    direccion,
    telefono,
    sexo
  } = paciente;

  await pool.execute(
    `INSERT INTO paciente (
      dni, correo, contraseña, nombre, apellido, fecha_nacimiento,
      direccion, telefono, sexo
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      dni,
      correo,
      contraseña,
      nombre,
      apellido,
      fecha_nacimiento,
      direccion,
      telefono,
      sexo
    ]
  );
}

// Busca el paciente solo por correo
export async function buscarPacientePorCorreo(correo: string): Promise<Paciente | null> {
  const [rows] = await pool.execute(
    `SELECT * FROM paciente WHERE correo = ?`,
    [correo]
  );
  if (Array.isArray(rows) && rows.length > 0) {
    return rows[0] as Paciente;
  }
  return null;
}