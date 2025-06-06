export interface Paciente {
  dni: string;
  correo?: string;
  password: string;
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  direccion?: string;
  telefono?: string;
  sexo?: string;
  tipo_documento: string;
}