import pool from '../config/database';

export class AdmisionRepository {


  static async obtenerDetalleAdmisionPorId(id_admision: number) {
    const [rows] = await pool.execute(
      `SELECT 
        A.id_admision,
        A.fecha_atencion,
        A.estado,
        A.motivo,
        A.hora_inicio,
        A.sub_turno,
        MT.num_habitacion,
        C.piso,
        C.pabellon,
        M.id_medico,
        M.nombre AS nombre_medico,
        M.apellido AS apellido_medico,
        E.nombre AS especialidad,
        D.nombre AS nombre_departamento,
        P.numero_historia_clinica,
        P.nombre AS nombre_paciente,
        P.apellido_paterno,
        P.apellido_materno,
        P.dni,
        P.sexo,
        P.fecha_nacimiento,
        P.direccion,
        P.telefono,
        P.correo
      FROM Admision A
      INNER JOIN Paciente P ON A.id_numero_historia_paciente = P.numero_historia_clinica
      INNER JOIN Medico M ON A.id_medico = M.id_medico
      INNER JOIN Especialidad E ON M.especialidad = E.id_especialidad
      INNER JOIN Departamento D ON M.id_departamento = D.id_departamento
      LEFT JOIN Sub_turno ST ON A.sub_turno = ST.id_sub_turno
      LEFT JOIN Medico_turno MT ON ST.id_medico_turno = MT.id_medico_turno
      LEFT JOIN Consultorio C ON MT.num_habitacion = C.num_habitacion
      WHERE A.id_admision = ?
      LIMIT 1`,
      [id_admision]
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  }
}
