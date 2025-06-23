import { AdmisionRepository } from '../repositories/admision.repository';

export class AdmisionService {

  static async obtenerDetalleAdmisionPorId(id_admision: number) {
    return await AdmisionRepository.obtenerDetalleAdmisionPorId(id_admision);
  }
  static async obtenerHorariosDisponibles(fechaDeseada: String, id_medico: number) {
    return await AdmisionRepository.obtenerHorariosDisponibles(fechaDeseada, id_medico);
  }
  static async sacarCita(idPaciente: number, idMedico: number, idSubTurno: number, fechaAtencion: string, motivo: string) {
    return await AdmisionRepository.sacarCita(idPaciente, idMedico, idSubTurno, fechaAtencion, motivo);
  }
}