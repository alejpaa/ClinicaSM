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
        <ul className="space-y-3">
          {pacientesPendientes.map((p) => (
            <li key={p.id_admision} className="flex justify-between items-center p-4 border rounded-lg">
              <div>
                <p className="font-medium text-gray-800">{p.nombre} {p.apellido}</p>
                <p className="text-sm text-gray-500">Admisión #{p.id_admision}</p>
              </div>
              <button
                onClick={() => navigate(`/medico/${id}/triaje/registrar/${p.id_admision}`)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Seleccionar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Triaje;
