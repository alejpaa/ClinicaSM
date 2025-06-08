// src/components/medico/Perfil.jsx
import React from "react";

const Perfil = () => {
  return (
    <div className="mt-6 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-blue-800 mb-4">Información Personal</h2>
      <div className="flex items-start gap-6">
        <img
          src="https://via.placeholder.com/120"
          alt="Foto del doctor"
          className="w-32 h-32 rounded-full object-cover shadow"
        />
        <div className="flex flex-col gap-2 text-gray-700">
          <p><strong>Nombre:</strong> Dr. Juan Pérez</p>
          <p><strong>Especialidad:</strong> Medicina General</p>
          <p><strong>Correo:</strong> juan.perez@sanmarcos.com</p>
          <p><strong>Teléfono:</strong> +51 987 654 321</p>
          <button className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
            Editar Perfil
          </button>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
