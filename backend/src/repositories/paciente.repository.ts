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
        a_filtrada.id_admision
     FROM (
        SELECT 
            a.*, 
            ROW_NUMBER() OVER (
              PARTITION BY a.id_numero_historia_paciente 
              ORDER BY ABS(DATEDIFF(a.fecha_atencion, CURDATE()))
            ) AS rn
        FROM Admision a
        WHERE a.estado = 'activo' AND a.id_medico = ?
     ) a_filtrada
     JOIN Paciente p ON p.numero_historia_clinica = a_filtrada.id_numero_historia_paciente
     WHERE a_filtrada.rn = 1`,
    [id_medico]
  );
  return rows as any[];
}
 static buscarPacientePorId = async (id: number): Promise<Paciente | null> => {
  console.log('Buscando paciente con ID:', id);
  
  try {
    const [rows] = await pool.execute(
      `CALL obtenerPacientePorNumHistorial(?);`,
      [id]
    );
    
    console.log('Resultado completo del stored procedure:', rows);
    console.log('Tipo de rows:', typeof rows);
    console.log('Es array rows?', Array.isArray(rows));
    
    // Los stored procedures de MySQL suelen devolver un array de arrays
    // El primer elemento contiene los resultados
    if (Array.isArray(rows) && rows.length > 0) {
      console.log('Primer elemento de rows:', rows[0]);
      
      // Si el primer elemento es un array, tomar el primer elemento de ese array
      const data = Array.isArray(rows[0]) ? rows[0][0] : rows[0];
      console.log('Datos finales del paciente:', data);
      
      if (data && typeof data === 'object') {
        return data as Paciente;
      }
    }
    
    console.log('No se encontró paciente con ID:', id);
    return null;
  } catch (error) {
    console.error('Error en buscarPacientePorId:', error);
    return null;
  }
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
    `CALL obtener_proximas_citas(?);`,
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

 static async actualizarDatosPaciente(
  id_paciente: number,
  datos: {
    correo: string,
    contraseña: string,
    nombre: string,
    apellido_paterno: string,
    apellido_materno: string,
    direccion: string,
    telefono: string,
    id_tipo_sangre: number
  }
): Promise<void> {
  const {
    correo,
    contraseña,
    nombre,
    apellido_paterno,
    apellido_materno,
    direccion,
    telefono,
    id_tipo_sangre
  } = datos;

  await pool.execute(
    `CALL actualizarDatosPaciente(?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id_paciente,
      correo,
      contraseña,
      nombre,
      apellido_paterno,
      apellido_materno,
      direccion,
      telefono,
      id_tipo_sangre
    ]
  );
} 
static async filtrarProximasCitas(filtros: {
  idPaciente: number,
  especialidad?: string | null,
  fechaInicio?: string | null,
  fechaFin?: string | null
}): Promise<any[]> {
  const {
    idPaciente,
    especialidad,
    fechaInicio,
    fechaFin
  } = filtros;

  const [rows] = await pool.execute(
    `CALL filtrar_proximas_citas(?, ?, ?, ?)`,
    [
      idPaciente,
      especialidad === "" ? null : especialidad,
      fechaInicio || null,
      fechaFin || null
    ]
  );
  return Array.isArray(rows) && Array.isArray(rows[0]) ? rows[0] : [];
}

static async obtenerEspecialidadesCitasPendientes(id_paciente: number): Promise<{ id_especialidad: number, nombre: string }[]> {
  const [rows] = await pool.execute(
    `CALL obtener_especialidades_citas_pendientes(?)`,
    [id_paciente]
  );
  // El primer elemento suele ser el resultset
  return Array.isArray(rows) && Array.isArray(rows[0])
    ? rows[0] as { id_especialidad: number, nombre: string }[]
    : [];
}

static async obtenerMedicosConCitasPendientesPorEspecialidad(
  id_paciente: number,
  especialidad: string | null
): Promise<{ id_medico: number, nombre_completo: string }[]> {
  const [rows] = await pool.execute(
    `CALL obtener_medicos_con_citas_pendientes_por_especialidadP(?, ?)`,
    [id_paciente, especialidad === "" ? null : especialidad]
  );
  return Array.isArray(rows) && Array.isArray(rows[0])
    ? rows[0] as { id_medico: number, nombre_completo: string }[]
    : [];
}

static async anularCita(id_cita: number): Promise<boolean> {
  try {
    const [rows]: any = await pool.execute(
      `CALL anular_cita(?)`,
      [id_cita]
    );

    // Verificamos si afectó alguna fila
    return true; // Si quieres podrías usar ROW_COUNT() como una mejora.
  } catch (error) {
    console.error("Error al anular la cita:", error);
    return false;
  }
}
}
