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
  static async listarPorMedico(id_medico: number): Promise<any[]> {
  const [rows] = await pool.execute(
    `SELECT 
        p.*, 
        a.id_admision
     FROM Medico m
     JOIN Admision a ON a.id_medico = m.id_medico
     JOIN Citas_atendidas ca ON ca.id_admision = a.id_admision
     JOIN Paciente p ON p.numero_historia_clinica = a.id_numero_historia_paciente
     WHERE m.id_medico = ? AND a.estado = 'activo'`,
    [id_medico]
  );
  return rows as any[];
}
 static buscarPacientePorId = async (id: number): Promise<Paciente | null> => {
  const [rows] = await pool.execute(
    `CALL obtenerPacientePorNumHistorial(?);`,
    [id]
  );
  if (Array.isArray(rows) && rows.length > 0) {
    return rows[0] as Paciente;
  }
  return null;
}

static obtenerHistorialCitas = async  (id: number): Promise<any[]> => {
  const [rows] = await pool.execute(
    `CALL obtener_historial_citas(?);`,
    [id]
  );
  if (Array.isArray(rows) && rows.length > 0) {
    return rows[0] as any[];
  }
  return [];

}

static obtenerCitasProgramadas = async (id : number): Promise<any[]> => {
  const [rows] = await pool.execute(
    `CALL obtener_paciente_por_id(?);`,
    [id]
  );
  if (Array.isArray(rows) && rows.length > 0) {
    return rows[0] as any[];
  }
  return [];
}
  static obtenerPacientesubturno = async (id: number): Promise<Paciente | null> => {
    const [rows] = await pool.execute(
      `SELECT 
          p.*
      FROM 
          Paciente p
      JOIN 
          Admision a ON p.numero_historia_clinica = a.id_numero_historia_paciente
      WHERE 
          a.sub_turno = ? `,
      [id]
    );

    if (Array.isArray(rows) && rows.length > 0) {
      return rows[0] as Paciente;
    }

    return null;
  }
}
