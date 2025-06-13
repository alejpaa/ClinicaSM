import { Especialidad } from "../models/especialidad";
import { EspecialidadRepository } from "../repositories/especialidad.repository";

export class EspecialidadService {
  static async obtenerEspecialidades(): Promise<Especialidad[]> {
    return await EspecialidadRepository.getAllEspecialiades();
  }

  static async crearEspecialidad(especialidad: Especialidad): Promise<void> {
    await EspecialidadRepository.crear(especialidad);
  }

}  