export interface Triaje_upsert {
  id_admision: number; 
  talla: number;
  peso: number;
  temperatura: number;
  presion_arterial: string;
  frecuencia_cardiaca: number;
  frecuencia_respiratoria: number;
  saturacion_oxigeno: number;
  id_grupo_sanguineo?: number; 
}
