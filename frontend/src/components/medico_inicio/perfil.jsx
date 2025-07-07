import React from "react";
import { useOutletContext } from "react-router-dom";

const Perfil = () => {
  const medico = useOutletContext();

  return (
    <section className="mt-6 max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Imagen del médico */}
        <div className="bg-gray-100 flex justify-center items-center p-6">
          <img
            src="https://www.stellamaris.com.pe/uploads/shares/medicos/22358.jpg?v=1.0"
            alt={`Foto de ${medico.nombre_medico}`}
            className="rounded-xl shadow-md object-cover h-full max-h-[400px]"
          />
        </div>

        {/* Datos del médico */}
        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">
            Dr. {medico.nombre_medico} {medico.apellido}
          </h2>

          <p className="text-gray-600 mb-1"><strong>Colegiatura:</strong> {medico.colegiatura}</p>
          <p className="text-gray-600 mb-1"><strong>Correo:</strong> {medico.correo || "No registrado"}</p>
          <p className="text-gray-600 mb-1"><strong>Teléfono:</strong> {medico.telefono || "No registrado"}</p>

          <div className="mt-4">
            <p className="text-sm font-semibold text-blue-700">Especialidades</p>
            <span className="inline-block mt-1 bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
              {medico.nombre_especialidad}
            </span>
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-blue-700">Departamento</p>
            <p className="text-gray-600 mt-1">{medico.nombre_departamento}</p>
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-blue-700">Rol</p>
            <p className="text-gray-600 mt-1">{medico.rol_departamento}</p>
          </div>

          {medico.concepto_especialidad && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-blue-700 mb-1">Descripción de la especialidad</p>
              <p className="text-gray-700 italic">{medico.concepto_especialidad}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Perfil;
