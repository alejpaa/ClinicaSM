import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const HistorialPacientes = () => {
  const [historial, setHistorial] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Aquí deberías hacer la petición real a tu backend para obtener el historial de pacientes
    // Ejemplo de datos simulados:
    setHistorial([
      {
        id: 1,
        nombre: "Carlos",
        apellido: "Ramírez",
        fecha_atencion: "2025-06-10",
        medico: "Dra. Ana García",
        especialidad: "Pediatría",
        motivo: "Control de niño sano"
      },
      {
        id: 2,
        nombre: "Lucía",
        apellido: "Torres",
        fecha_atencion: "2025-06-12",
        medico: "Dr. Juan Pérez",
        especialidad: "Cardiología",
        motivo: "Chequeo cardiaco"
      }
    ]);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Historial de Pacientes</h2>
      {historial.length === 0 ? (
        <p className="text-gray-600 text-center">No hay atenciones registradas en el departamento.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-blue-100">
            <thead>
              <tr className="bg-blue-50 text-blue-800 text-sm">
                <th className="px-4 py-2 text-left">Paciente</th>
                <th className="px-4 py-2 text-left">Fecha Atención</th>
                <th className="px-4 py-2 text-left">Médico</th>
                <th className="px-4 py-2 text-left">Especialidad</th>
                <th className="px-4 py-2 text-left">Motivo</th>
                <th className="px-4 py-2 text-left"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {historial.map((h) => (
                <tr key={h.id} className="hover:bg-blue-50">
                  <td className="px-4 py-2">{h.nombre} {h.apellido}</td>
                  <td className="px-4 py-2">{h.fecha_atencion}</td>
                  <td className="px-4 py-2">{h.medico}</td>
                  <td className="px-4 py-2">{h.especialidad}</td>
                  <td className="px-4 py-2">{h.motivo}</td>
                  <td className="px-4 py-2">
                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-semibold"
                      onClick={() => navigate("detalle-paciente", { state: { paciente: h } })}
                    >
                      Más detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default HistorialPacientes;
