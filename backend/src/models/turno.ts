
export interface Turno {
  id_turno?: number; // opcional porque se auto incrementa
  nombre?: string | null;
  dia: string;
  hora_inicio: string; // formato "HH:MM:SS", como lo devuelve MySQL TIME
  hora_fin: string;    // igual que arriba
  id_departamento?: number | null;
}
