import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DetallePaciente = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const paciente = location.state?.paciente;

  if (!paciente) {
    return (
      <div className="bg-white rounded-xl shadow p-6 mt-8 text-center">
        <h2 className="text-xl font-bold text-blue-800 mb-4">Detalle de Paciente</h2>
        <p className="text-gray-600">No se encontró información del paciente.</p>
        <button onClick={() => navigate(-1)} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Volver</button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Detalle de Paciente</h2>
      <div className="space-y-2 text-gray-700">
        <p><span className="font-semibold">Nombre:</span> {paciente.nombre} {paciente.apellido}</p>
        <p><span className="font-semibold">Fecha de Atención:</span> {paciente.fecha_atencion}</p>
        <p><span className="font-semibold">Médico:</span> {paciente.medico}</p>
        <p><span className="font-semibold">Especialidad:</span> {paciente.especialidad}</p>
        <p><span className="font-semibold">Motivo:</span> {paciente.motivo}</p>
        {/* Agrega aquí más campos detallados según tu modelo */}
      </div>
      <button onClick={() => navigate(-1)} className="mt-6 bg-blue-600 text-white px-4 py-2 rounded">Volver</button>
    </div>
  );
};

export default DetallePaciente;
