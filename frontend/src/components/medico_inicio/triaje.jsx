import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { FaNotesMedical } from "react-icons/fa";

const Triaje = () => {
  const { id } = useParams();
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
    <div className="mt-10 px-8 py-10 bg-white rounded-2xl shadow-2xl">
      <div className="flex items-center gap-3 mb-8">
        <FaNotesMedical className="text-blue-600 text-3xl" />
        <h2 className="text-3xl font-extrabold text-blue-800">
          Pacientes pendientes de Triaje
        </h2>
      </div>

      {cargando ? (
        <p className="text-gray-600">Cargando pacientes...</p>
      ) : pacientesPendientes.length === 0 ? (
        <p className="text-gray-500 italic">No hay pacientes pendientes de triaje.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-blue-200 shadow-md">
          <table className="min-w-full divide-y divide-blue-100 bg-white text-center">
            <thead className="bg-blue-800 text-white">
              <tr>
                <th className="py-3 px-4">Nombre</th>
                <th className="py-3 px-4">Apellido</th>
                <th className="py-3 px-4">Admisión</th>
                <th className="py-3 px-4">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pacientesPendientes.map((p, idx) => (
                <tr
                  key={p.id_admision || `${p.dni || p.numero_documento || 'pac'}-${idx}`}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="py-3 px-4 text-gray-800 font-medium">{p.nombre}</td>
                  <td className="py-3 px-4 text-gray-800 font-medium">
                    {p.apellido || p.apellido_paterno || ""}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block bg-blue-100 text-blue-800 font-medium px-3 py-1 rounded-full text-sm shadow-sm">
                      #{p.id_admision}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() =>
                        navigate(`/inicio_medico/${id}/triaje/registrar/${p.id_admision}`, {
                          state: { paciente: p }
                        })
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-md transition"
                    >
                      Registrar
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
