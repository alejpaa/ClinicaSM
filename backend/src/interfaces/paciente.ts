export interface Paciente {
  numero_historia_clinica?: number;
  dni: string;
  correo: string;
  contraseña: string;
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  direccion: string;
  telefono: string;
  sexo: string
  id_grupo_sanguineo?: number | null
  antecedentes_clinicos?: string | null;
}
