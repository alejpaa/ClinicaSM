import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const Triaje = () => {
  const { id } = useParams(); // ID del médico
  const navigate = useNavigate();
  const [pacientesPendientes, setPacientesPendientes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerPacientes = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/paciente/medico/${id}`);
        setPacientesPendientes(res.data || []);
      } catch (error) {
        console.error("Error al cargar pacientes:", error);
      } finally {
        setCargando(false);
      }
    };

    obtenerPacientes();
  }, [id]);

  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-blue-800 mb-4">Pacientes pendientes de Triaje</h2>

      {cargando ? (
        <p className="text-gray-600">Cargando pacientes...</p>
      ) : pacientesPendientes.length === 0 ? (
        <p className="text-gray-600">No hay pacientes pendientes de triaje.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-blue-100">
            <thead>
              <tr className="bg-blue-50 text-blue-800 text-sm">
                <th className="px-4 py-2 text-left">Nombre</th>
                <th className="px-4 py-2 text-left">Apellido</th>
                <th className="px-4 py-2 text-left">Código Admisión</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-50">
              {pacientesPendientes.map((p, idx) => (
                <tr key={p.id_admision || `${p.dni || p.numero_documento || 'pac'}-${idx}` } className="hover:bg-blue-50">
                  <td className="px-4 py-2">{p.nombre}</td>
                  <td className="px-4 py-2">{p.apellido || p.apellido_paterno || ''}</td>
                  <td className="px-4 py-2">#{p.id_admision}</td>
                  <td className="px-4 py-2 text-right">
                    <button
                        onClick={() =>
                      navigate(`/medico/${id}/triaje/registrar/${p.id_admision}`, {
                        state: { paciente: p } 
                      })
                    }
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Registrar Triaje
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

export default Triaje;
