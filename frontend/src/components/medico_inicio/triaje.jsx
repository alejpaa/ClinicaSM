import React, { useState } from "react";

const Triaje = () => {
  const [formulario, setFormulario] = useState({
    tipoDocumento: "DNI",
    numeroDocumento: "",
    talla: "",
    peso: "",
    temperatura: "",
    ritmoCardiaco: "",
    presionArterial: "",
    saturacion: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos de triaje:", formulario);
    // Aquí se podría enviar a una API
  };

  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-blue-800 mb-4">Formulario de Triaje</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Talla (cm)</label>
            <input
              type="number"
              name="talla"
              value={formulario.talla}
              onChange={handleChange}
              className="w-full p-2 border rounded"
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
            />
          </div>
          <div>
            <label className="block text-gray-700">Saturación (%)</label>
            <input
              type="number"
              name="saturacion"
              value={formulario.saturacion}
              onChange={handleChange}
              className="w-full p-2 border rounded"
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

export default Triaje;
