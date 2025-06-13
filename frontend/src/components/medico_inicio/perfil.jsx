import React from "react";
import { useOutletContext } from "react-router-dom";

const Perfil = () => {
  const medico = useOutletContext();

  return (
    <section className="mt-8 max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
      <div className="flex flex-col items-center gap-4">
        <img
          src="https://via.placeholder.com/120"
          alt={`Foto de ${medico.nombre_medico}`}
          className="w-28 h-28 rounded-full object-cover border-4 border-blue-200 shadow"
        />
        <h2 className="text-xl font-bold text-blue-800 mb-1">
          Dr. {medico.nombre_medico} {medico.apellido}
        </h2>
        <span className="text-blue-500 text-sm font-medium bg-blue-50 px-3 py-1 rounded-full">
          {medico.nombre_especialidad}
        </span>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-3 text-gray-700 text-base">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Correo:</span>{" "}
          <span>{medico.correo}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Teléfono:</span>{" "}
          <span>
            {medico.telefono || (
              <span className="italic text-gray-400">No registrado</span>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Colegiatura:</span>{" "}
          <span>{medico.colegiatura}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Departamento:</span>{" "}
          <span>{medico.nombre_departamento}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Rol:</span>{" "}
          <span>{medico.rol_departamento}</span>
        </div>
      </div>
      {medico.concepto_especialidad && (
        <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
          <p className="text-blue-700 font-semibold mb-1">
            Sobre su especialidad:
          </p>
          <p className="text-gray-600 text-sm">
            {medico.concepto_especialidad}
          </p>
        </div>
      )}
      <div className="mt-8 flex justify-center">
        <button className="px-6 py-2 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition">
          Editar Perfil
        </button>
      </div>
    </section>
  );
};

export default Perfil;
