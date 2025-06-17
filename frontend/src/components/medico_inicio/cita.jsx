import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Dialog } from "@headlessui/react";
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
          credentials: 'include'
        });
        if (response.ok) {
          const data = await response.json();
          setCitas(data);
          setCitasFiltradas(data); // Mostrar todas inicialmente
        }
      } catch (error) {
        console.error("Error al cargar las citas del médico", error);
      }
    };

    if (medico?.id_medico) {
      fetchCitasDoctor();
    }
  }, [medico]);

  const abrirModal = (tipo, paciente) => {
    const contenido =
      tipo === "triaje"
        ? `Información de triaje del paciente ${paciente}.`
        : `Historial clínico del paciente ${paciente}.`;
    setModalContent(contenido);
    setModalOpen(true);
  };

  const aplicarFiltros = () => {
    let filtradas = [...citas];

    if (fechaExacta) {
      filtradas = filtradas.filter(cita =>
        cita.fecha_atencion.startsWith(fechaExacta)
      );
    } else {
      if (fechaInicio) {
        filtradas = filtradas.filter(cita =>
          cita.fecha_atencion >= fechaInicio
        );
      }
      if (fechaFin) {
        filtradas = filtradas.filter(cita =>
          cita.fecha_atencion <= fechaFin
        );
      }
    }

    setCitasFiltradas(filtradas);
  };

  const limpiarFiltros = () => {
    setFechaInicio("");
    setFechaFin("");
    setFechaExacta("");
    setCitasFiltradas(citas); // Mostrar todas de nuevo
  };

  return (
    <div className="flex flex-row items-start gap-14 px-6 py-4">
      {/* Sección de citas */}
      <div className="w-3/5 flex flex-col">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Citas Programadas</h2>
        {citasFiltradas.length === 0 ? (
          <p className="text-gray-600 italic">No hay pacientes programados para atender.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {citasFiltradas.map((cita, index) => (
              <CartillaCitaDoctor
                key={index}
                cita={cita}
                onVerTriaje={() => abrirModal("triaje", cita.nombre_paciente)}
                onVerHistorial={() => abrirModal("historial", cita.nombre_paciente)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Sección de filtros */}
      <div className="w-2/5 bg-white rounded-2xl shadow p-6 pt-1">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Filtros</h2>

        {/* Fechas desde-hasta */}
        <div className="mb-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label htmlFor="fechaInicio" className="block text-sm font-medium text-gray-600 mb-1">Desde:</label>
              <input
                type="date"
                id="fechaInicio"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="fechaFin" className="block text-sm font-medium text-gray-600 mb-1">Hasta:</label>
              <input
                type="date"
                id="fechaFin"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                className="w-full border rounded px-3 py-2"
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
            className="w-full border rounded px-3 py-2"
          />
        </div>

        {/* Botones */}
        <div className="flex flex-col gap-3">
          <button
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 w-full cursor-pointer transition duration-200"
            onClick={aplicarFiltros}
          >
            Aplicar Filtros
          </button>
          <button
            className="bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 w-full cursor-pointer transition duration-200"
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
          <Dialog.Panel className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
            <Dialog.Title className="text-lg font-bold text-blue-800 mb-2">
              Información del Paciente
            </Dialog.Title>
            <Dialog.Description className="text-gray-700">
              {modalContent}
            </Dialog.Description>
            <div className="mt-4 text-right">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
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
