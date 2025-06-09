export interface Medico {
  id_medico?: number;
  nombre: string;
  apellido: string;
  especialidad: number;
  colegiatura: string;
  telefono?: string | null;
  correo?: string | null;
  contraseña: string;
  id_departamento?: number | null;
  rol_departamento?: 'Director de Departamento' | 'Subdirector de departamento' | 'Medico Regular';
}