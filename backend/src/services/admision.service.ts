import { AdmisionRepository } from '../repositories/admision.repository';

export class AdmisionService {

  static async obtenerDetalleAdmisionPorId(id_admision: number) {
    return await AdmisionRepository.obtenerDetalleAdmisionPorId(id_admision);
  }
}