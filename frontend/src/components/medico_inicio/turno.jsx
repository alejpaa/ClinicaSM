import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { FaUser, FaArrowLeft } from "react-icons/fa";

const Turno = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id, id_turno } = useParams();
  const [subturnos, setSubturnos] = useState([]);
  const { nombreTurno } = location.state || {};

  useEffect(() => {
    const fetchSubturnos = async () => {
      try {
        const res = await fetch("http://localhost:4000/subturno/listar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id_medico: Number(id), id_turno: Number(id_turno) }),
        });
        const data = await res.json();
        setSubturnos(data);
      } catch (error) {
        console.error("Error al cargar subturnos:", error);
      }
    };

    fetchSubturnos();
  }, [id, id_turno]);

  return (
    <div className="p-8 bg-white rounded-2xl shadow-xl mt-6">
      <h2 className="text-3xl font-bold text-blue-800 mb-4 flex items-center gap-3">
        <FaUser className="text-blue-500" />
        Subturnos del Turno:{" "}
        <span className="text-blue-600">{nombreTurno || `#${id_turno}`}</span>
      </h2>

      {subturnos.length === 0 ? (
        <p className="text-gray-600">No hay subturnos disponibles para este turno.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-blue-800 text-white text-center">
              <tr>
                <th className="py-3 px-4">Hora Inicio</th>
                <th className="py-3 px-4">Hora Fin</th>
                <th className="py-3 px-4">Estado</th>
                <th className="py-3 px-4">Paciente</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {subturnos.map((sub, index) => (
                <tr
                  key={sub.id_sub_turno}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100 transition`}
                >
                  <td className="text-center py-3 px-4 font-medium text-gray-700">{sub.hora_inicio}</td>
                  <td className="text-center py-3 px-4 font-medium text-gray-700">{sub.hora_fin}</td>
                  <td className="text-center py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        sub.estado === "disponible"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {sub.estado.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-left text-gray-800">
                    {sub.nombre
                      ? `${sub.nombre} ${sub.apellido_paterno} ${sub.apellido_materno}`
                      : <span className="text-gray-400 italic">Sin asignar</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Botón Volver al final */}
      <div className="mt-8 flex justify-start">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition"
        >
          <FaArrowLeft className="text-gray-600" />
          Volver
        </button>
      </div>
    </div>
  );
};

export default Turno;
