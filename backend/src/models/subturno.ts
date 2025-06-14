export interface SubTurno {
  id_sub_turno: number;
  estado: 'disponible' | 'ocupado';
  hora_inicio: string; // formato 'HH:MM:SS'
  hora_fin: string;    // formato 'HH:MM:SS'
  nombre: string | null;
  apellido_paterno: string | null;
  apellido_materno: string | null;
}
