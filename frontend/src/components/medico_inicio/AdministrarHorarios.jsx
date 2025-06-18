import React, { useEffect, useState, useCallback } from "react";

const DIAS_SEMANA = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo"
];

const TURNOS = [
  { nombre: "Mañana", hora_inicio: "08:00", hora_fin: "12:00" },
  { nombre: "Tarde", hora_inicio: "12:00", hora_fin: "16:00" },
  { nombre: "Noche", hora_inicio: "16:00", hora_fin: "20:00" }
];

const MEDICOS_EJEMPLO = [
  { id: 1, nombre: "Juan Pérez" },
  { id: 2, nombre: "Ana García" },
  { id: 3, nombre: "Carlos Torres" }
];

const HORARIOS_HABILITADOS = [
  { dia: "Lunes", turno: "Mañana" },
  { dia: "Lunes", turno: "Tarde" },
  { dia: "Martes", turno: "Noche" },
  { dia: "Miércoles", turno: "Mañana" }
];

const horariosEjemplo = [
  { dia: "Lunes", turno: "Mañana", medico: "Juan Pérez" },
  { dia: "Lunes", turno: "Tarde", medico: "Ana García" },
  { dia: "Martes", turno: "Noche", medico: "Carlos Torres" },
  { dia: "Miércoles", turno: "Mañana", medico: "Ana García" }
];

const AdministrarHorarios = () => {
  const [horarios, setHorarios] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDia, setModalDia] = useState("");
  const [modalTurno, setModalTurno] = useState("");
  const [modoAgregar, setModoAgregar] = useState(false);
  const [modalAsignarOpen, setModalAsignarOpen] = useState(false);
  const [medicoSeleccionado, setMedicoSeleccionado] = useState("");
  const [habitaciones, setHabitaciones] = useState(2); // Por defecto 2 habitaciones
  const [cambiosPendientes, setCambiosPendientes] = useState(false);

  useEffect(() => {
    // Adaptar horariosEjemplo para múltiples médicos
    setHorarios([
      { dia: "Lunes", turno: "Mañana", medicos: ["Juan Pérez"] },
      { dia: "Lunes", turno: "Tarde", medicos: ["Ana García"] },
      { dia: "Martes", turno: "Noche", medicos: ["Carlos Torres"] },
      { dia: "Miércoles", turno: "Mañana", medicos: ["Ana García"] }
    ]);
  }, []);

  // Marcar cambios pendientes en cada acción relevante
  const marcarCambios = useCallback(() => setCambiosPendientes(true), []);

  // Advertir al usuario si hay cambios pendientes
  useEffect(() => {
    const handler = (e) => {
      if (cambiosPendientes) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [cambiosPendientes]);

  const esHorarioHabilitado = (dia, turno) => {
    return HORARIOS_HABILITADOS.some(h => h.dia === dia && h.turno === turno) ||
      horarios.some(h => h.dia === dia && h.turno === turno);
  };

  const abrirModal = (dia, turno) => {
    setModalDia(dia);
    setModalTurno(turno);
    setModalAsignarOpen(true);
    setMedicoSeleccionado("");
    setModoAgregar(false);
  };

  const abrirModalAgregar = () => {
    setModalDia("");
    setModalTurno("");
    setModalOpen(true);
    setModoAgregar(true);
  };

  const agregarHorario = () => {
    if (!modalDia || !modalTurno) return;
    setHorarios((prev) => {
      const filtrados = prev.filter(h => !(h.dia === modalDia && h.turno === modalTurno));
      return [...filtrados, { dia: modalDia, turno: modalTurno, medicos: [] }];
    });
    setModalOpen(false);
    marcarCambios();
  };

  const removerMedico = (nombreMedico) => {
    setHorarios((prev) => prev.map(h => {
      if (h.dia === modalDia && h.turno === modalTurno) {
        return { ...h, medicos: h.medicos.filter(m => m !== nombreMedico) };
      }
      return h;
    }));
    setModalAsignarOpen(false);
    marcarCambios();
  };

  const asignarMedico = () => {
    if (!medicoSeleccionado || !modalDia || !modalTurno) return;
    setHorarios((prev) => {
      const idx = prev.findIndex(h => h.dia === modalDia && h.turno === modalTurno);
      if (idx !== -1) {
        const horario = prev[idx];
        if (horario.medicos.length < habitaciones && !horario.medicos.includes(medicoSeleccionado)) {
          const nuevos = [...prev];
          nuevos[idx] = { ...horario, medicos: [...horario.medicos, medicoSeleccionado] };
          return nuevos;
        }
        return prev;
      } else {
        return [...prev, { dia: modalDia, turno: modalTurno, medicos: [medicoSeleccionado] }];
      }
    });
    setModalAsignarOpen(false);
    marcarCambios();
  };

  const handleHabitacionesChange = (e) => {
    setHabitaciones(Number(e.target.value));
    marcarCambios();
  };

  // Guardar cambios en la base de datos
  const guardarCambios = async () => {
    try {
      // Aquí deberías ajustar la URL y el método según tu backend
      await fetch('/api/horarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ horarios, habitaciones })
      });
      setCambiosPendientes(false);
      alert('Cambios guardados correctamente.');
    } catch (err) {
      alert('Error al guardar los cambios.');
    }
  };

  // Para el modal de agregar, mostrar todas las combinaciones habilitadas (ocupadas o no)
  const horariosDisponibles = HORARIOS_HABILITADOS;

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Administrar Horarios</h2>
      <div className="flex justify-end mb-4 gap-4">
        <div className="flex items-center gap-2">
          <label className="font-semibold text-blue-800">Habitaciones:</label>
          <input
            type="number"
            min={1}
            className="border rounded px-2 py-1 w-16"
            value={habitaciones}
            onChange={handleHabitacionesChange}
          />
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded font-semibold shadow transition"
          onClick={abrirModalAgregar}
        >
          Agregar Horario
        </button>
        <button
          className={`bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded font-semibold shadow transition ${!cambiosPendientes ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={guardarCambios}
          disabled={!cambiosPendientes}
        >
          Guardar cambios
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-blue-100 text-center">
          <thead>
            <tr className="bg-blue-50 text-blue-800 text-sm">
              <th className="px-4 py-2">Turno</th>
              {DIAS_SEMANA.map((dia) => (
                <th key={dia} className="px-4 py-2">{dia}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-blue-50">
            {TURNOS.map((turno) => (
              <tr key={turno.nombre}>
                <td className="px-4 py-2 font-semibold text-blue-700">
                  {turno.nombre}
                  <br />
                  <span className="text-xs text-gray-500">{turno.hora_inicio} - {turno.hora_fin}</span>
                </td>
                {DIAS_SEMANA.map((dia) => {
                  if (!esHorarioHabilitado(dia, turno.nombre)) {
                    return <td key={dia} className="px-4 py-2 bg-gray-100 text-gray-400 italic">No disponible</td>;
                  }
                  const horario = horarios.find(h => h.dia === dia && h.turno === turno.nombre);
                  return (
                    <td key={dia} className="px-4 py-2">
                      {horario && horario.medicos && horario.medicos.length > 0 ? (
                        <>
                          {horario.medicos.map(medico => (
                            <span key={medico} className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-1 mr-1">
                              {medico}
                              <button
                                className="ml-1 bg-red-500 hover:bg-red-600 text-white px-1 py-0.5 rounded text-xs font-semibold"
                                onClick={() => { setModalDia(dia); setModalTurno(turno.nombre); removerMedico(medico); }}
                              >
                                ×
                              </button>
                            </span>
                          ))}
                          {horario.medicos.length < habitaciones && (
                            <button
                              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold mt-1"
                              onClick={() => abrirModal(dia, turno.nombre)}
                            >
                              Asignar
                            </button>
                          )}
                        </>
                      ) : (
                        <button
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-semibold"
                          onClick={() => abrirModal(dia, turno.nombre)}
                        >
                          Asignar
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Modal para agregar horario */}
      {modalOpen && modoAgregar && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ backdropFilter: 'blur(4px)', background: 'rgba(255,255,255,0.2)' }}>
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
            <h3 className="text-xl font-bold text-blue-800 mb-4">Agregar Horario</h3>
            <label className="block text-gray-700 mb-1">Día</label>
            <select
              className="w-full border rounded p-2 mb-4"
              value={modalDia}
              onChange={e => setModalDia(e.target.value)}
            >
              <option value="">Selecciona un día</option>
              {DIAS_SEMANA.map(dia => (
                <option key={dia} value={dia}>{dia}</option>
              ))}
            </select>
            <label className="block text-gray-700 mb-1">Turno</label>
            <select
              className="w-full border rounded p-2 mb-4"
              value={modalTurno}
              onChange={e => setModalTurno(e.target.value)}
              disabled={!modalDia}
            >
              <option value="">Selecciona un turno</option>
              {TURNOS.filter(turno =>
                !horarios.some(h => h.dia === modalDia && h.turno === turno.nombre)
              ).map(turno => (
                <option key={turno.nombre} value={turno.nombre}>{turno.nombre}</option>
              ))}
            </select>
            <div className="flex gap-2 justify-end">
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setModalOpen(false)}
              >
                Cancelar
              </button>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
                onClick={agregarHorario}
                disabled={!modalDia || !modalTurno}
              >
                Agregar
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Modal para asignar médico a un horario habilitado */}
      {modalAsignarOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ backdropFilter: 'blur(4px)', background: 'rgba(255,255,255,0.2)' }}>
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
            <h3 className="text-xl font-bold text-blue-800 mb-4">Asignar Médico</h3>
            <p className="mb-2 text-gray-700">Día: <span className="font-semibold">{modalDia}</span></p>
            <p className="mb-4 text-gray-700">Turno: <span className="font-semibold">{modalTurno}</span></p>
            <select
              className="w-full border rounded p-2 mb-4"
              value={medicoSeleccionado}
              onChange={e => setMedicoSeleccionado(e.target.value)}
            >
              <option value="">Selecciona un médico</option>
              {MEDICOS_EJEMPLO.map(m => (
                <option key={m.id} value={m.nombre}>{m.nombre}</option>
              ))}
            </select>
            <div className="flex gap-2 justify-end">
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
                onClick={() => setModalAsignarOpen(false)}
              >
                Cancelar
              </button>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
                onClick={asignarMedico}
                disabled={!medicoSeleccionado}
              >
                Asignar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdministrarHorarios;
