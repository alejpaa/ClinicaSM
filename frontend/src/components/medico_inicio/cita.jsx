import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Dialog } from "@headlessui/react";
import { FaCalendarCheck } from "react-icons/fa";
import CartillaCitaDoctor from "./CartillaCitaDoctor";

const CitasProgramadasDoctor = () => {
  const medico = useOutletContext();
  const [citas, setCitas] = useState([]);
  const [citasFiltradas, setCitasFiltradas] = useState([]);

  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [fechaExacta, setFechaExacta] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");

  useEffect(() => {
    const fetchCitasDoctor = async () => {
      try {
        const response = await fetch(`http://localhost:4000/medico/citas_pendientes/${medico.id_medico}`, {
          credentials: "include",
        });
        if (response.ok) {
          const data = await response.json();
          setCitas(data);
          setCitasFiltradas(data);
        }
      } catch (error) {
        console.error("Error al cargar las citas del médico", error);
      }
    };

    if (medico?.id_medico) fetchCitasDoctor();
  }, [medico]);

  const abrirModal = async (tipo, cita) => {
    if (tipo === "triaje") {
      setModalContent(<div className="text-blue-700">Cargando ficha de triaje...</div>);
      setModalOpen(true);
      try {
        const res = await fetch(`http://localhost:4000/triaje/por-admision/${cita.id_admision}`);
        if (res.ok) {
          const triaje = await res.json();
          setModalContent(
            <div>
              <div className="font-bold text-blue-700 mb-2">Ficha de Triaje</div>
              <div className="space-y-1 text-gray-700">
                <div><span className="font-semibold">Peso:</span> {triaje.peso} kg</div>
                <div><span className="font-semibold">Talla:</span> {triaje.talla} cm</div>
                <div><span className="font-semibold">Temperatura:</span> {triaje.temperatura} °C</div>
                <div><span className="font-semibold">Presión Arterial:</span> {triaje.presion_arterial}</div>
                <div><span className="font-semibold">Frecuencia Cardíaca:</span> {triaje.frecuencia_cardiaca} lpm</div>
                <div><span className="font-semibold">Frecuencia Respiratoria:</span> {triaje.frecuencia_respiratoria} rpm</div>
                <div><span className="font-semibold">Saturación de Oxígeno:</span> {triaje.saturacion_oxigeno} %</div>
                <div><span className="font-semibold">Grupo Sanguíneo:</span> {triaje.grupo_sanguineo || 'No especificado'}</div>
              </div>
            </div>
          );
        } else {
          setModalContent(<div className="text-red-600">No hay triaje registrado para este paciente.</div>);
        }
      } catch (err) {
        setModalContent(<div className="text-red-600">Error al consultar el triaje.</div>);
      }
    } else {
      setModalContent(
        <div>
          <div className="font-bold text-blue-700 mb-2">Historial Clínico</div>
          <div>Historial clínico del paciente {cita.nombre_paciente}.</div>
        </div>
      );
      setModalOpen(true);
    }
  };

  const aplicarFiltros = () => {
    let filtradas = [...citas];

    if (fechaExacta) {
      filtradas = filtradas.filter((cita) =>
        cita.fecha_atencion.startsWith(fechaExacta)
      );
    } else {
      if (fechaInicio) filtradas = filtradas.filter((cita) => cita.fecha_atencion >= fechaInicio);
      if (fechaFin) filtradas = filtradas.filter((cita) => cita.fecha_atencion <= fechaFin);
    }

    setCitasFiltradas(filtradas);
  };

  const limpiarFiltros = () => {
    setFechaInicio("");
    setFechaFin("");
    setFechaExacta("");
    setCitasFiltradas(citas);
  };

  return (
<div className="flex flex-row items-start rounded-2xl gap-8 px-8 py-10 bg-white min-h-screen mt-10    ">
      {/* Panel izquierdo - Citas */}
      <div className="w-3/5 bg-white shadow-2xl rounded-2xl p-6 border border-blue-100">
        <div className="flex items-center gap-3 mb-6">
          <FaCalendarCheck className="text-blue-600 text-2xl" />
          <h2 className="text-2xl font-extrabold text-blue-800">Citas Programadas</h2>
        </div>

        {citasFiltradas.length === 0 ? (
          <p className="text-gray-600 italic">No hay pacientes programados para atender.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {citasFiltradas.map((cita, index) => (
              <CartillaCitaDoctor
                key={index}
                cita={cita}
                onVerTriaje={() => abrirModal("triaje", cita)}
                onVerHistorial={() => abrirModal("historial", cita)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Panel derecho - Filtros */}
      <div className="w-2/5 bg-white rounded-2xl shadow-2xl p-6 border border-blue-100 mt-4">
        {/* Título estilizado */}
        <div className="flex items-center gap-3 mb-4">
          <FaCalendarCheck className="text-blue-600 text-xl" />
          <h2 className="text-xl font-bold text-blue-800">Filtros</h2>
        </div>

        {/* Fechas desde-hasta */}
        <div className="mb-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1">Desde:</label>
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 shadow-sm"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-600 mb-1">Hasta:</label>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Fecha exacta */}
        <div className="mb-4">
          <label className="block font-medium text-gray-700 mb-1">Fecha exacta:</label>
          <input
            type="date"
            value={fechaExacta}
            onChange={(e) => setFechaExacta(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 shadow-sm"
          />
        </div>

        {/* Botones */}
        <div className="flex flex-col gap-3">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg w-full transition font-semibold shadow"
            onClick={aplicarFiltros}
          >
            Aplicar Filtros
          </button>
          <button
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg w-full transition font-medium shadow-sm"
            onClick={limpiarFiltros}
          >
            Quitar Filtros
          </button>
        </div>
      </div>


      {/* Modal */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-bold text-blue-800 mb-2">
              Información del Paciente
            </Dialog.Title>
            <Dialog.Description className="text-gray-700">
              {modalContent}
            </Dialog.Description>
            <div className="mt-4 text-right">
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
                onClick={() => setModalOpen(false)}
              >
                Cerrar
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default CitasProgramadasDoctor;
