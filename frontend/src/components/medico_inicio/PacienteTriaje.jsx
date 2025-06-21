import React, { useState, useEffect } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaHeartbeat, FaArrowLeft } from "react-icons/fa";

const PacienteTriaje = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { paciente } = location.state || {};
  const { id_admision } = useParams();

  const [grupos, setGrupos] = useState([]);
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });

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
    setMensaje({ tipo: "", texto: "" });

    // Validación básica antes de enviar
    const camposNumericos = [
      "talla",
      "peso",
      "temperatura",
      "ritmoCardiaco",
      "frecuenciaRespiratoria",
      "saturacion"
    ];
    for (const campo of camposNumericos) {
      if (!formulario[campo] || isNaN(Number(formulario[campo]))) {
        setMensaje({ tipo: "error", texto: `El campo ${campo} es obligatorio y debe ser un número válido.` });
        return;
      }
    }
    if (!formulario.presionArterial) {
      setMensaje({ tipo: "error", texto: "El campo presionArterial es obligatorio." });
      return;
    }
    if (!formulario.id_admision) {
      setMensaje({ tipo: "error", texto: "No se encontró el id de admisión." });
      return;
    }

    const payload = {
      id_admision: Number(formulario.id_admision),
      talla: Number(formulario.talla),
      peso: Number(formulario.peso),
      temperatura: Number(formulario.temperatura),
      presion_arterial: formulario.presionArterial,
      frecuencia_cardiaca: Number(formulario.ritmoCardiaco),
      frecuencia_respiratoria: Number(formulario.frecuenciaRespiratoria),
      saturacion_oxigeno: Number(formulario.saturacion),
      id_grupo_sanguineo: formulario.id_grupo_sanguineo
        ? Number(formulario.id_grupo_sanguineo)
        : null
    };

    try {
      const res = await axios.post("http://localhost:4000/triaje/registrar", payload);
      setMensaje({ tipo: "success", texto: `Triaje registrado}` });
    } catch (error) {
      let msg = "Error desconocido al registrar triaje.";
      if (error.response?.data?.error) {
        msg = error.response.data.error;
      } else if (error.response?.data?.message) {
        msg = error.response.data.message;
      } else if (error.message) {
        msg = error.message;
      }
      setMensaje({ tipo: "error", texto: msg });
    }
  };

  const nombreGrupoSanguineo = paciente?.id_grupo_sanguineo
    ? grupos.find((g) => g.id_grupo_sanguineo === paciente.id_grupo_sanguineo)?.nombre
    : "";

  return (
    <div className="mt-10 px-8 py-10 bg-white rounded-2xl shadow-2xl border border-blue-100">
      <div className="flex items-center gap-3 mb-8">
        <FaHeartbeat className="text-red-500 text-3xl" />
        <h2 className="text-3xl font-extrabold text-blue-800">Formulario de Triaje</h2>
      </div>

      {mensaje.texto && (
        <div
          className={`mb-6 px-4 py-3 rounded-lg shadow ${
            mensaje.tipo === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"
          }`}
        >
          {mensaje.texto}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Tipo y número de documento */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Tipo de Documento</label>
            <select
              name="tipoDocumento"
              value={formulario.tipoDocumento}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
            >
              <option value="DNI">DNI</option>
              <option value="Pasaporte">Pasaporte</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Número de Documento</label>
            <input
              type="text"
              name="numeroDocumento"
              value={formulario.numeroDocumento}
              disabled
              className="w-full border border-gray-200 bg-gray-100 text-gray-600 rounded-lg px-4 py-2 shadow-sm cursor-not-allowed"
            />
          </div>

          {/* Grupo sanguíneo */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Grupo Sanguíneo</label>
            {paciente?.id_grupo_sanguineo ? (
              <input
                type="text"
                disabled
                value={nombreGrupoSanguineo || "Asignado"}
                className="w-full border border-gray-200 bg-gray-100 text-gray-600 rounded-lg px-4 py-2 shadow-sm cursor-not-allowed"
              />
            ) : (
              <select
                name="id_grupo_sanguineo"
                value={formulario.id_grupo_sanguineo}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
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

          {/* Campos clínicos */}
          {[
            { label: "Talla (cm)", name: "talla" },
            { label: "Peso (kg)", name: "peso" },
            { label: "Temperatura (°C)", name: "temperatura", step: "0.1" },
            { label: "Ritmo Cardíaco (lpm)", name: "ritmoCardiaco" },
            { label: "Frecuencia Respiratoria", name: "frecuenciaRespiratoria" },
            { label: "Presión Arterial", name: "presionArterial", type: "text" },
            { label: "Saturación de Oxígeno (%)", name: "saturacion" }
          ].map((field, idx) => (
            <div key={idx}>
              <label className="block text-gray-700 font-medium mb-1">{field.label}</label>
              <input
                type={field.type || "number"}
                name={field.name}
                value={formulario[field.name]}
                onChange={handleChange}
                step={field.step}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 shadow-sm"
              />
            </div>
          ))}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md font-semibold transition"
          >
            Registrar Triaje
          </button>
        </div>
      </form>
    </div>
  );
};

export default PacienteTriaje;
