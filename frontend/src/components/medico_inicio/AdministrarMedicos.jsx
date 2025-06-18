import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { User } from "lucide-react";

const AdministrarMedicos = () => {
  const [medicos, setMedicos] = useState([]);

  useEffect(() => {
    // Aquí deberías hacer la petición real a tu backend para obtener los médicos del departamento
    // Ejemplo de datos simulados:
    setMedicos([
      {
        id_medico: 1,
        nombre: "Juan",
        apellido: "Pérez",
        especialidad: "Cardiología",
        correo: "juan.perez@clinica.com",
        telefono: "987654321",
        rol_departamento: "Medico Regular"
      },
      {
        id_medico: 2,
        nombre: "Ana",
        apellido: "García",
        especialidad: "Pediatría",
        correo: "ana.garcia@clinica.com",
        telefono: "912345678",
        rol_departamento: "Subdirector de departamento"
      }
    ]);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Administrar Médicos</h2>
      {medicos.length === 0 ? (
        <p className="text-gray-600 text-center">No hay médicos registrados en el departamento.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medicos.map((medico) => (
            <Card key={medico.id_medico} className="hover:shadow-xl transition cursor-pointer">
              <CardContent className="p-6 flex flex-col items-center gap-2">
                <User className="w-10 h-10 text-blue-700 mb-2" />
                <h3 className="text-lg font-semibold text-blue-800">Dr. {medico.nombre} {medico.apellido}</h3>
                <p className="text-sm text-gray-600">Especialidad: {medico.especialidad}</p>
                <p className="text-sm text-gray-600">Correo: {medico.correo}</p>
                <p className="text-sm text-gray-600">Teléfono: {medico.telefono}</p>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-50 text-blue-700 mt-2">{medico.rol_departamento}</span>
                {/* Aquí puedes agregar botones para editar, eliminar o cambiar rol */}
                <div className="flex gap-2 mt-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded text-xs font-semibold">Editar</button>
                  <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded text-xs font-semibold">Eliminar</button>
                  <button className="bg-gray-200 hover:bg-gray-300 text-blue-800 px-4 py-1 rounded text-xs font-semibold border border-blue-200">Más detalle</button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdministrarMedicos;
