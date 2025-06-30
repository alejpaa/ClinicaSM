import { Especialidad } from "../models/especialidad";
import { EspecialidadRepository } from "../repositories/especialidad.repository";

export class EspecialidadService {
  static async obtenerEspecialidades(limit?: number): Promise<Especialidad[]> {
    return await EspecialidadRepository.getAllEspecialiades(limit);
  }

  static async crearEspecialidad(especialidad: Especialidad): Promise<void> {
    await EspecialidadRepository.crear(especialidad);
  }

}  