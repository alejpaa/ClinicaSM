import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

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
  const { id } = useParams(); // ID del médico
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

  const irASubturnos = (idTurno) => {
    navigate(`/inicio_medico/${id}/horario/${idTurno}`);
  };

  return (
    <div className="mt-8 px-6 py-8 bg-white rounded-2xl shadow-xl">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-blue-800">Horario Semanal</h2>
          <p className="text-md text-gray-600 mt-1 font-medium">{rangoSemana}</p>
        </div>

        <div className="flex gap-2 mt-4 sm:mt-0">
          <button
            onClick={() => setSemanaActual((prev) => (prev - 1 + 4) % 4)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
          >
            ← Semana anterior
          </button>
          <button
            onClick={() => setSemanaActual((prev) => (prev + 1) % 4)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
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
              className={`p-5 rounded-xl shadow-md text-white min-h-[160px] transition ${
                hayTurnos ? "bg-green-500" : "bg-gray-400"
              }`}
            >
              <h3 className="text-lg font-semibold">{dia}</h3>
              <p className="text-sm italic">{fechasSemana[index]}</p>

              {hayTurnos ? (
                <ul className="mt-3 space-y-2 text-sm">
                  {turnosDelDia.map((t) => (
                    <li
                      key={t.id_turno}
                      onClick={() => irASubturnos(t.id_turno)}
                      className="cursor-pointer hover:underline hover:opacity-90"
                      title="Ver subturnos"
                    >
                      ⏰ {t.hora_inicio} - {t.hora_fin}
                      {t.nombre && ` (${t.nombre})`}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm">Día libre</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Horario;
