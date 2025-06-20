import React from "react";
import { Card, CardContent } from "../ui/card";
import { User } from "lucide-react";

const TarjetaMedico = ({ medico, onEditar, obtenerNombreEspecialidad }) => {
  return (
    <Card className="hover:shadow-xl transition cursor-pointer">
      <CardContent className="p-6 flex flex-col items-center gap-2">
        <User className="w-10 h-10 text-blue-700 mb-2" />
        <h3 className="text-lg font-semibold text-blue-800">
          Dr(a). {medico.nombre} {medico.apellido}
        </h3>
        <p className="text-sm text-gray-600">
          Especialidad: {obtenerNombreEspecialidad(medico.especialidad)}
        </p>
        <p className="text-sm text-gray-600">Correo: {medico.correo}</p>
        <p className="text-sm text-gray-600">Teléfono: {medico.telefono}</p>
        <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-700 mt-2">
          {medico.rol_departamento}
        </span>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onEditar(medico)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded text-xs font-semibold"
          >
            Editar
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-xs font-semibold">
            Eliminar
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-blue-800 px-4 py-1 rounded text-xs font-semibold border border-blue-200">
            Más detalle
          </button>
        </div>
      </CardContent>
    </Card> 
  );
};

export default TarjetaMedico;
