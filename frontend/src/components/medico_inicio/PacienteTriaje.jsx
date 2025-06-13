import React, { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import axios from "axios";

const PacienteTriaje = () => {
  const location = useLocation();
  const { paciente } = location.state || {};
  const { id_admision } = useParams();

  const [grupos, setGrupos] = useState([]);
  const [formulario, setFormulario] = useState({
    id_admision: id_admision || "",
    tipoDocumento: "DNI",
    numeroDocumento: paciente?.dni || "",
    talla: "",
    peso: "",
    temperatura: "",
    ritmoCardiaco: "",
    frecuenciaRespiratoria: "",
    presionArterial: "",
    saturacion: "",
    id_grupo_sanguineo: paciente?.id_grupo_sanguineo || ""
  });

  useEffect(() => {
    const cargarGrupos = async () => {
      try {
        const res = await axios.get("http://localhost:4000/gruposanguineo");
        setGrupos(res.data);
      } catch (err) {
        console.error("Error cargando grupos sanguíneos:", err);
      }
    };
    cargarGrupos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
            id_admision: Number(formulario.id_admision),
            talla: Number(formulario.talla),
            peso: Number(formulario.peso),
            temperatura: Number(formulario.temperatura),
            presion_arterial: formulario.presionArterial, 
            frecuencia_cardiaca: Number(formulario.ritmoCardiaco),
            frecuencia_respiratoria: Number(formulario.frecuenciaRespiratoria),
            saturacion_oxigeno: Number(formulario.saturacion),
            id_grupo_sanguineo: formulario.id_grupo_sanguineo ? Number(formulario.id_grupo_sanguineo) : null
            };

      const res = await axios.post("http://localhost:4000/triaje/registrar", payload);
      alert("Triaje registrado con ID: " + res.data.id_triaje);
    } catch (error) {
      console.error("Error al registrar triaje:", error);
      alert("Error al registrar triaje");
    }
  };

  const nombreGrupoSanguineo = paciente?.id_grupo_sanguineo
    ? grupos.find((g) => g.id_grupo_sanguineo === paciente.id_grupo_sanguineo)?.nombre
    : "";

  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-blue-800 mb-4">Formulario de Triaje</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Documento */}
          <div>
            <label className="block text-gray-700">Tipo de Documento</label>
            <select
              name="tipoDocumento"
              value={formulario.tipoDocumento}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            >
              <option value="DNI">DNI</option>
              <option value="Pasaporte">Pasaporte</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700">Número de Documento</label>
            <input
              type="text"
              name="numeroDocumento"
              value={formulario.numeroDocumento}
              disabled
              className="w-full p-2 border rounded bg-gray-100 cursor-not-allowed"
            />
          </div>

          {/* Grupo Sanguíneo */}
          <div>
            <label className="block text-gray-700">Grupo Sanguíneo</label>
            {paciente?.id_grupo_sanguineo ? (
              <input
                type="text"
                disabled
                value={nombreGrupoSanguineo || "Asignado"}
                className="w-full p-2 border rounded bg-gray-100 cursor-not-allowed"
              />
            ) : (
              <select
                name="id_grupo_sanguineo"
                value={formulario.id_grupo_sanguineo}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              >
                <option value="">Seleccione grupo sanguíneo</option>
                {grupos.map((g) => (
                  <option key={g.id_grupo_sanguineo} value={g.id_grupo_sanguineo}>
                    {g.nombre}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Datos clínicos */}
          <div>
            <label className="block text-gray-700">Talla (cm)</label>
            <input
              type="number"
              name="talla"
              value={formulario.talla}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Peso (kg)</label>
            <input
              type="number"
              name="peso"
              value={formulario.peso}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Temperatura (°C)</label>
            <input
              type="number"
              step="0.1"
              name="temperatura"
              value={formulario.temperatura}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Ritmo Cardíaco (lpm)</label>
            <input
              type="number"
              name="ritmoCardiaco"
              value={formulario.ritmoCardiaco}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Frecuencia Respiratoria</label>
            <input
              type="number"
              name="frecuenciaRespiratoria"
              value={formulario.frecuenciaRespiratoria}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Presión Arterial</label>
            <input
              type="text"
              name="presionArterial"
              value={formulario.presionArterial}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Saturación de Oxígeno (%)</label>
            <input
              type="number"
              name="saturacion"
              value={formulario.saturacion}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Registrar Triaje
        </button>
      </form>
    </div>
  );
};

export default PacienteTriaje;
