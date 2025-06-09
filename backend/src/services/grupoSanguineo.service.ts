import {Grupo_sanguineo} from "../models/grupo_sanguineo";
import {SangreRepository} from "../repositories/sangre.repository";

export class GrupoSanguineoService {
  // Método para crear un grupo sanguíneo
  static async crearGrupoSanguineo(grupoSanguineo: Grupo_sanguineo): Promise<void> {
    await SangreRepository.crear(grupoSanguineo);
  }


  // Método para listar todos los grupos sanguíneos
  static async listarGruposSanguineos(): Promise<Grupo_sanguineo[]> {
    return await SangreRepository.listar();
  }
}