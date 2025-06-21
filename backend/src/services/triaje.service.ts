import { Triaje_upsert } from '../models/Triaje_upsert';
import { TriajeRepository } from '../repositories/triaje.repository';

export class TriajeService {
  /**
   * Valida clínicamente los datos y procesa el triaje
   * (insertando o actualizando según corresponda)
   */
  static async procesarTriaje(datos: Triaje_upsert): Promise<number> {
    const {
      id_admision,
      talla,
      temperatura,
      peso,
      frecuencia_cardiaca,
      frecuencia_respiratoria,
      saturacion_oxigeno,
      presion_arterial,
      id_grupo_sanguineo
    } = datos;

    // Validaciones generales
    if (!id_admision || id_admision <= 0) {
      throw new Error('ID de admisión inválido o no especificado.');
    }

    if (talla < 30 || talla > 300) {
      throw new Error('La talla debe estar entre 30 cm y 300 cm.');
    }

    if (temperatura < 20 || temperatura > 50) {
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
      throw new Error('La saturación de oxígeno debe estar entre 50% y 100%.');
    }


    return await TriajeRepository.guardarOActualizarTriaje(datos);
  }


  static async obtenerTriajePorAdmision(id_admision: number) {
    if (!id_admision || id_admision <= 0) {
      throw new Error('ID de admisión inválido.');
    }

    return await TriajeRepository.obtenerTriajePorAdmision(id_admision);
  }
}
