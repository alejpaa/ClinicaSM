import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Dialog } from "@headlessui/react";
import TarjetaMedico from "./tarjetaMedico";
import { useParams } from "react-router-dom";

const AdministrarMedicos = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { idDepartamento } = location.state || {};
  const { id } = useParams();

  const [medicos, setMedicos] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [medicoEditando, setMedicoEditando] = useState(null);
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    especialidad: ""
  });
  const [nombreDepartamento, setNombreDepartamento] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/especialidad")
      .then(res => res.json())
      .then(data => setEspecialidades(data))
      .catch(() => setEspecialidades([]));
  }, []);

  useEffect(() => {
    if (!idDepartamento) return;
    fetch(`http://localhost:4000/departamento/${idDepartamento}`)
      .then(res => res.json())
      .then(data => {
        setMedicos(data);
        if (data.length > 0 && data[0].nombre_departamento) {
          setNombreDepartamento(data[0].nombre_departamento);
        }
      })
      .catch(() => setMedicos([]));
  }, [idDepartamento]);

  const obtenerNombreEspecialidad = (id) => {
    const espec = especialidades.find(e => e.id_especialidad === id);
    return espec ? espec.nombre : "Sin asignar";
  };

  const abrirModalEditar = (medico) => {
    setMedicoEditando(medico);
    setFormData({
      nombre: medico.nombre,
      apellido: medico.apellido,
      correo: medico.correo,
      telefono: medico.telefono,
      especialidad: medico.especialidad
    });
    setModalOpen(true);
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const guardarCambios = async () => {
    try {
      const res = await fetch(`http://localhost:4000/medico/${medicoEditando.id_medico}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error("Error al guardar");

      const actualizados = medicos.map(m =>
        m.id_medico === medicoEditando.id_medico ? { ...m, ...formData } : m
      );
      setMedicos(actualizados);
      setModalOpen(false);
    } catch (err) {
      alert("Hubo un error al actualizar el médico");
    }
  };

  // Helper para formatear nombre en URL
  const urlNombre = (medico) =>
    `${medico.apellido}_${medico.nombre}`.replace(/\s+/g, '').toLowerCase();

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-10">
      <h2 className="text-2xl font-bold text-blue-800 mb-2 text-center">Administrar Médicos</h2>
      {nombreDepartamento && (
        <h3 className="text-lg font-semibold text-blue-600 mb-6 text-center">Departamento: {nombreDepartamento}</h3>
      )}

      {medicos.length === 0 ? (
        <p className="text-gray-600 text-center">No hay médicos registrados en el departamento.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medicos.map((medico) => (
            <TarjetaMedico
              key={medico.id_medico}
              medico={medico}
              obtenerNombreEspecialidad={obtenerNombreEspecialidad}
              onEditar={() => navigate(`/inicio_medico/${id}/editar-medico/${urlNombre(medico)}`, { state: { id: medico.id_medico } })}
            />
          ))}
        </div>
      )}

      {/* MODAL */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white rounded-lg shadow-xl p-6 max-w-lg w-full">
            <Dialog.Title className="text-lg font-bold text-blue-800 mb-4">
              Editar Médico
            </Dialog.Title>

            <div className="space-y-4">
              {["nombre", "apellido", "correo", "telefono"].map((field) => (
                <input
                  key={field}
                  name={field}
                  value={formData[field]}
                  onChange={handleInputChange}
                  className="w-full border rounded px-3 py-2"
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                />
              ))}
              <select
                name="especialidad"
                value={formData.especialidad}
                onChange={handleInputChange}
                className="w-full border rounded px-3 py-2"
              >
                <option value="">Seleccione especialidad</option>
                {especialidades.map((esp) => (
                  <option key={esp.id_especialidad} value={esp.id_especialidad}>
                    {esp.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end mt-6 gap-2">
              <button
                onClick={() => setModalOpen(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded"
              >
                Cancelar
              </button>
              <button
                onClick={guardarCambios}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Guardar Cambios
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default AdministrarMedicos;
