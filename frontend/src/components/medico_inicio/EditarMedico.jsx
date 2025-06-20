import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

const EditarMedico = () => {
  const outletMedico = useOutletContext();
  const { state } = useLocation();
  const id_medico = state?.id;

  const [editEnabled, setEditEnabled] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    especialidad: ""
  });
  const [medico, setMedico] = useState(null);
  const [especialidades, setEspecialidades] = useState([]);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const res = await fetch(`http://localhost:4000/medico/${id_medico}`);
        const data = await res.json();
        setMedico(data);
        setFormData({
          nombre: data.nombre_medico || "",
          apellido: data.apellido || "",
          correo: data.correo || "",
          telefono: data.telefono || "",
          especialidad: data.id_especialidad || ""
        });
      } catch (err) {
        console.error("Error al cargar datos del médico", err);
      }
    };

    if (id_medico) cargarDatos();
  }, [id_medico]);

  // Cargar especialidades
  useEffect(() => {
    fetch("http://localhost:4000/especialidad")
      .then((res) => res.json())
      .then((data) => setEspecialidades(data))
      .catch(() => setEspecialidades([]));
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const guardarCambios = async () => {
    try {
      const res = await fetch(`http://localhost:4000/medico/editarMedico/${id_medico}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Error al actualizar");
      alert("Médico actualizado correctamente");
      setEditEnabled(false);
    } catch (err) {
      alert("Error al guardar cambios");
    }
  };

  if (!medico) {
    return <p className="text-gray-500 text-center mt-10">Cargando datos del médico...</p>;
  }

  return (
    <section className="mt-6 max-w-4xl mx-auto bg-white rounded-xl shadow-md p-8">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Editar Datos del Médico</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          disabled={!editEnabled}
          className="w-full border px-4 py-2 rounded"
          placeholder="Nombre"
        />
        <input
          type="text"
          name="apellido"
          value={formData.apellido}
          onChange={handleChange}
          disabled={!editEnabled}
          className="w-full border px-4 py-2 rounded"
          placeholder="Apellido"
        />

        {/* Colegiatura - solo lectura */}
        <input
          type="text"
          value={medico?.colegiatura || ""}
          disabled
          className="w-full border bg-gray-100 text-gray-500 px-4 py-2 rounded cursor-not-allowed"
          placeholder="Código de Colegiatura"
        />

        <input
          type="email"
          name="correo"
          value={formData.correo}
          onChange={handleChange}
          disabled={!editEnabled}
          className="w-full border px-4 py-2 rounded"
          placeholder="Correo"
        />
        <input
          type="text"
          name="telefono"
          value={formData.telefono}
          onChange={handleChange}
          disabled={!editEnabled}
          className="w-full border px-4 py-2 rounded"
          placeholder="Teléfono"
        />

        <select
          name="especialidad"
          value={formData.especialidad}
          onChange={handleChange}
          disabled={!editEnabled}
          className="w-full border px-4 py-2 rounded"
        >
          <option value="">Seleccione especialidad</option>
          {especialidades.map((esp) => (
            <option key={esp.id_especialidad} value={esp.id_especialidad}>
              {esp.nombre}
            </option>
          ))}
        </select>

        {/* Rol - solo lectura */}
        <input
          type="text"
          value={medico?.rol_departamento || ""}
          disabled
          className="w-full border bg-gray-100 text-gray-500 px-4 py-2 rounded cursor-not-allowed"
          placeholder="Rol en Departamento"
        />
      </div>

      <div className="mt-6 flex justify-between">
        <button
          onClick={() => setEditEnabled(!editEnabled)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
        >
          {editEnabled ? "Deshabilitar edición" : "Habilitar edición"}
        </button>

        <button
          onClick={guardarCambios}
          disabled={!editEnabled}
          className={`px-4 py-2 rounded text-white ${
            editEnabled ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Guardar Cambios
        </button>
      </div>
    </section>
  );
};

export default EditarMedico;
