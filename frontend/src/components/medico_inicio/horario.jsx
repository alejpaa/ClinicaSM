import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { FaClock } from "react-icons/fa";

const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

const obtenerFechasDeSemana = (semanaOffset) => {
  const hoy = new Date();
  const diaActual = hoy.getDay();
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((diaActual + 6) % 7) + semanaOffset * 7);

  return diasSemana.map((_, i) => {
    const fecha = new Date(lunes);
    fecha.setDate(lunes.getDate() + i);
    const dia = fecha.getDate();
    const mes = fecha.toLocaleString("default", { month: "long" });
    return `${dia} de ${mes}`;
  });
};

const Horario = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [turnos, setTurnos] = useState([]);
  const [semanaActual, setSemanaActual] = useState(0);

  useEffect(() => {
    const obtenerTurnos = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/turno/${id}`);
        setTurnos(res.data);
      } catch (error) {
        console.error("Error al cargar los turnos:", error);
      }
    };

    obtenerTurnos();
  }, [id]);

  const fechasSemana = obtenerFechasDeSemana(semanaActual);
  const rangoSemana = `${fechasSemana[0]} - ${fechasSemana[fechasSemana.length - 1]}`;

  const turnosPorDia = diasSemana.reduce((acc, dia) => {
    acc[dia] = turnos.filter((t) => t.dia === dia);
    return acc;
  }, {});

  const irASubturnos = (idTurno, nombreTurno) => {
    navigate(`/inicio_medico/${id}/horario/${idTurno}`, {
      state: { nombreTurno }
    });
  };

  return (
    <div className="mt-10 px-8 py-10 bg-white rounded-2xl shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-blue-800">📅 Horario Semanal</h2>
          <p className="text-md text-gray-600 mt-1 font-medium">{rangoSemana}</p>
        </div>

        <div className="flex gap-3 mt-4 sm:mt-0">
          <button
            onClick={() => setSemanaActual((prev) => (prev - 1 + 4) % 4)}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-xl shadow-sm"
          >
            ← Semana anterior
          </button>
          <button
            onClick={() => setSemanaActual((prev) => (prev + 1) % 4)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl shadow-sm"
          >
            Siguiente semana →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {diasSemana.map((dia, index) => {
          const turnosDelDia = turnosPorDia[dia] || [];
          const hayTurnos = turnosDelDia.length > 0;

          return (
            <div
              key={dia}
              className={`p-5 rounded-xl shadow-md min-h-[180px] transition text-gray-900 ${
                hayTurnos ? "bg-blue-50 border border-blue-200" : "bg-gray-100 border border-gray-300"
              }`}
            >
              <h3 className="text-xl font-semibold text-blue-700">{dia}</h3>
              <p className="text-sm italic text-gray-600">{fechasSemana[index]}</p>

              {hayTurnos ? (
                <ul className="mt-4 space-y-4">
                  {turnosDelDia.map((t) => (
                    <li
                      key={t.id_turno}
                      className="flex justify-between items-center bg-white p-3 rounded-lg shadow border border-gray-200"
                    >
                      <div>
                        <p className="font-medium text-gray-800 flex items-center gap-2">
                          <FaClock className="text-blue-600" /> {t.hora_inicio} - {t.hora_fin}
                        </p>
                        {t.nombre && (
                          <p className="text-sm text-gray-600 mt-1 italic">{t.nombre}</p>
                        )}
                      </div>
                      <button
                        onClick={() => irASubturnos(t.id_turno, t.nombre)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1.5 rounded-md shadow"
                      >
                        Ver subturnos
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-gray-500">Día libre</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Horario;
