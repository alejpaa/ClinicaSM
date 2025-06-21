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
  static async buscarPorIdDepartamento(idDepartamento: number): Promise<Medico[]> {
    const [rows] = await pool.execute(
      'SELECT * FROM Medico WHERE id_departamento = ?',
      [idDepartamento]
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
  static async actualizarMedico(id: number, datos: Partial<Medico>): Promise<void> {
    const {
      nombre,
      apellido,
      especialidad,
      colegiatura,
      telefono,
      correo,
      contraseña,
      id_departamento,
      rol_departamento
    } = datos;

    const campos: string[] = [];
    const valores: (string | number | null)[] = [];

    if (nombre !== undefined) {
      campos.push('nombre = ?');
      valores.push(nombre);
    }
    if (apellido !== undefined) {
      campos.push('apellido = ?');
      valores.push(apellido);
    }
    if (especialidad !== undefined) {
      campos.push('especialidad = ?');
      valores.push(especialidad);
    }
    if (colegiatura !== undefined) {
      campos.push('colegiatura = ?');
      valores.push(colegiatura);
    }
    if (telefono !== undefined) {
      campos.push('telefono = ?');
      valores.push(telefono);
    }
    if (correo !== undefined) {
      campos.push('correo = ?');
      valores.push(correo);
    }
    if (contraseña !== undefined) {
      campos.push('contraseña = ?');
      valores.push(contraseña);
    }
    if (id_departamento !== undefined) {
      campos.push('id_departamento = ?');
      valores.push(id_departamento);
    }
    if (rol_departamento !== undefined) {
      campos.push('rol_departamento = ?');
      valores.push(rol_departamento);
    }

    if (campos.length === 0) {
      return; // No hay campos para actualizar
    }

    await pool.execute(
      `UPDATE Medico SET ${campos.join(', ')} WHERE id_medico = ?`,
      [...valores, id]
    );
  }

  static async obtenerPacientesPorDepartamento(id_departamento: number) {
    // Consulta: Pacientes atendidos en el departamento del médico
    // Se obtiene la información relevante de paciente, admisión, médico y especialidad
    const [rows] = await pool.execute(
      `SELECT 
        P.numero_historia_clinica,
        P.nombre AS nombre,
        P.apellido_paterno AS apellido,
        A.fecha_atencion,
        M.nombre AS medico,
        E.nombre AS especialidad,
        A.motivo,
        A.estado,
        A.id_admision
      FROM Admision A
      INNER JOIN Paciente P ON A.id_numero_historia_paciente = P.numero_historia_clinica
      INNER JOIN Medico M ON A.id_medico = M.id_medico
      INNER JOIN Especialidad E ON M.especialidad = E.id_especialidad
      WHERE M.id_departamento = ?
      ORDER BY A.fecha_atencion DESC`,
      [id_departamento]
    );
    return rows;
  }
  static async obtenerFechasDeTemporada(id_medico: number): Promise<any[]> {
    const [rows] :any = await pool.execute(
      `CALL obtener_fechas_dias_permitidos(?)`,
      [id_medico]
    );
    return rows[0] as any[];
  }
}
