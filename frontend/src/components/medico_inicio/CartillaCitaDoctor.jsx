import { ClipboardList } from "lucide-react";

const CartillaCitaDoctor = ({ cita }) => {
  // Combinar fecha + hora
  const fechaStr = new Date(cita.fecha_atencion).toISOString().split("T")[0];
  const horaStr = cita.hora_inicio;
  const fechaCompleta = new Date(`${fechaStr}T${horaStr}`);

  const hoy = new Date();
  const diasFaltantes = Math.ceil((fechaCompleta - hoy) / (1000 * 60 * 60 * 24));

  const fechaFormateada = fechaCompleta.toLocaleDateString("es-PE", {
    dateStyle: "short",
  });

  const horaFormateada = fechaCompleta.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const handleVerTriaje = () => {
    alert(`Ver triaje de ${cita.nombre_paciente}`);
    // Aquí podrías abrir modal o redirigir a ruta /triaje/:id
  };

  const handleVerHistorial = () => {
    alert(`Ver historial de ${cita.nombre_paciente}`);
    // Aquí podrías abrir modal o redirigir a ruta /historial/:id
  };

  return (
    <div className="flex flex-col gap-4 p-5 bg-white border-l-4 border-blue-600 shadow-md hover:shadow-lg rounded-xl transition-shadow">
      {/* Encabezado */}
      <header className="flex items-start gap-3 mb-2">
        <ClipboardList className="text-blue-600 w-6 h-6 mt-1" />
        <div>
          <h3 className="text-gray-800 font-bold text-base">
            {cita.nombre_especialidad || "Especialidad"}
          </h3>
          <p className="text-sm text-gray-500">
            {fechaFormateada} — {horaFormateada} hrs
          </p>
        </div>
      </header>

      {/* Datos de la cita */}
      <div className="text-sm text-gray-800 space-y-1">
        <p><span className="font-semibold text-gray-900">Consultorio:</span> {cita.num_habitacion ?? "N/A"}</p>
        <p><span className="font-semibold text-gray-900">Paciente:</span> {`${cita.nombre_paciente} ${cita.apellido_paterno} ${cita.apellido_materno}`}</p>
        <p><span className="font-semibold text-gray-900">Días faltantes:</span> {diasFaltantes > 0 ? diasFaltantes : 0}</p>
        <p><span className="font-semibold text-gray-900">Motivo:</span> {cita.motivo || "No especificado"}</p>
      </div>

      {/* Botones */}
      <div className="flex gap-4 pt-2">
        <button
          onClick={handleVerTriaje}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
        >
          Ver Triaje
        </button>
        <button
          onClick={handleVerHistorial}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
        >
          Ver Historial
        </button>
      </div>
    </div>
  );
};

export default CartillaCitaDoctor;
