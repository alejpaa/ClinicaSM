// Este archivo contiene las consultas que se haran a la base de datos
import pool from '../config/database';
import { Paciente } from '../interfaces/paciente';

export async function crearPaciente(paciente: Paciente) {
  const {
    dni,
    correo,
    password,
    nombre,
    apellido,
    fecha_nacimiento,
    direccion,
    telefono,
    sexo,
    tipo_documento
  } = paciente;

  await pool.execute(
    `INSERT INTO paciente (
      dni, correo, password, nombre, apellido, fecha_nacimiento,
      direccion, telefono, sexo ,tipo_documento
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,?)`,
    [
      dni,
      correo,
      password,
      nombre,
      apellido,
      fecha_nacimiento,
      direccion,
      telefono,
      sexo,
      tipo_documento
    ]
  );
}