export interface Paciente {
  numero_historia_clinica?: number | null;
  dni: string;
  correo?: string | null;
  contraseña: string;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  fecha_nacimiento: string;
  direccion?: string | null;
  telefono?: string | null;
  sexo?: 'Masculino' | 'Femenino' | null;
  id_grupo_sanguineo?: number | null;
  antecedentes_clinicos?: string | null;
}
