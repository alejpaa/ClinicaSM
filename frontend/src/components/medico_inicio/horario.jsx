import React, { useState } from "react";

const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

// Simulamos horarios semanales: true = trabaja, false = libre
const horariosPorSemana = [
  [true, true, true, true, true], // Semana 1
  [true, false, true, false, true], // Semana 2
  [false, false, false, false, false], // Semana 3 (vacaciones)
];

const Horario = () => {
  const [semanaActual, setSemanaActual] = useState(0);

  const avanzarSemana = () => {
    setSemanaActual((prev) => (prev + 1) % horariosPorSemana.length);
  };

  const retrocederSemana = () => {
    setSemanaActual((prev) => (prev - 1 + horariosPorSemana.length) % horariosPorSemana.length);
  };

  const horarioSemana = horariosPorSemana[semanaActual];

  // Función para obtener la fecha base de la semana actual
  const obtenerFechasSemana = () => {
    const hoy = new Date();
    const diaSemana = hoy.getDay();
    const lunes = new Date(hoy);
    lunes.setDate(hoy.getDate() - ((diaSemana + 6) % 7) + semanaActual * 7);
    
    return diasSemana.map((_, i) => {
      const fecha = new Date(lunes);
      fecha.setDate(lunes.getDate() + i);
      const dia = fecha.getDate();
      const mes = fecha.toLocaleString("default", { month: "long" });
      return `${dia} de ${mes}`;
    });
  };

  const fechasSemana = obtenerFechasSemana();

  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-blue-800">Horario Semanal</h2>
        <div className="space-x-2">
          <button
            onClick={retrocederSemana}
            className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
          >
            ← Semana anterior
          </button>
          <button
            onClick={avanzarSemana}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
          >
            Siguiente semana →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {diasSemana.map((dia, index) => (
          <div
            key={dia}
            className={`p-4 rounded-xl shadow text-white ${
              horarioSemana[index] ? "bg-green-500" : "bg-gray-400"
            }`}
          >
            <h3 className="text-lg font-semibold">{dia}</h3>
            <p className="text-sm italic">{fechasSemana[index]}</p>
            {horarioSemana[index] ? (
              <p>Horario: 08:00 - 16:00</p>
            ) : (
              <p>Día libre</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Horario;
