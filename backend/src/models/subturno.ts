export interface SubTurno {
  id_sub_turno?: number;
  id_medico_turno: number; 
  estado?: 'disponible' | 'ocupado' | null;
  hora_inicio: string; // formato 'HH:MM:SS'
  hora_fin: string;    // formato 'HH:MM:SS'
}
