import React from "react";
import { Card, CardContent } from "../ui/card";

const MedicoDashboard = () => {
  const nombreMedico = "Dr. Juan Pérez"; // Podrías obtener esto del contexto del usuario autenticado
  const fecha = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-100">
      
      <div className="container mx-auto px-4 mb-6">
        <Card>
          <CardContent className="p-6 text-center">
            <h1 className="text-2xl font-bold text-blue-800">
              Bienvenido, {nombreMedico}
            </h1>
            <p className="text-gray-600 text-lg mt-2">Hoy es {fecha}</p>
            <p className="text-gray-500 mt-4">Selecciona una opción del panel superior para comenzar.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MedicoDashboard;
