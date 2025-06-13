import { Triaje_upsert } from '../models/Triaje_upsert';
import { TriajeRepository } from '../repositories/triaje.repository';

export class TriajeService {
  /**
   * Valida y procesa el triaje clínico
   */

  static async procesarTriaje(datos: Triaje_upsert): Promise<number> {
    const {
      temperatura,
      peso,
      frecuencia_cardiaca,
      frecuencia_respiratoria,
      saturacion_oxigeno,
      presion_arterial
    } = datos;

    // Validaciones clínicas mínimas
    if (temperatura < 20 || temperatura > 50)  {
      throw new Error('La temperatura debe estar entre 20°C y 50°C.');
    }

    if (peso < 1 || peso > 400) {
      throw new Error('El peso debe ser mayor a 1 kg y razonable.');
    }

    if (frecuencia_cardiaca < 30 || frecuencia_cardiaca > 200) {
      throw new Error('Frecuencia cardíaca fuera de rango permitido.');
    }

    if (frecuencia_respiratoria < 5 || frecuencia_respiratoria > 60) {
      throw new Error('Frecuencia respiratoria fuera de rango clínico.');
    }

    if (saturacion_oxigeno < 50 || saturacion_oxigeno > 100) {
      throw new Error('La saturación de oxígeno debe ser al menos 50%.');
    }

    return await TriajeRepository.guardarOActualizarTriaje(datos);
  }
}
