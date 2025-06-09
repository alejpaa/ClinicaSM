import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, User, CalendarDays, HeartPulse, Clock } from "lucide-react";
import Perfil from "@/components/medico/Perfil";

const MedicoDashboard = () => {
  const [bloqueActivo, setBloqueActivo] = useState(null);

  const nombreMedico = "Dr. Juan Pérez";
  const fecha = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Encabezado con logo, nombre de la clínica y botón de cerrar sesión */}
      <header className="bg-blue-800 py-2 rounded-3xl shadow-lg shadow-blue-200 m-4">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-white" /> {/* Espacio para el logo */}
            <span className="text-white text-xl font-semibold">Clínica San Marcos</span>
          </div>
          <Button variant="outline" className="flex items-center gap-2 text-white hover:text-blue-900 hover:bg-blue-200 transition">
            <LogOut className="w-4 h-4" /> Cerrar sesión
          </Button>
        </div>
      </header>

      {/* Ventana de bienvenida */}
      <div className="container mx-auto px-4 mb-6">
        <Card>
          <CardContent className="p-6 text-center">
            <h1 className="text-2xl font-bold text-blue-800">Bienvenido, {nombreMedico}</h1>
            <p className="text-gray-600 text-lg mt-2">Hoy es {fecha}</p>
          </CardContent>
        </Card>
      </div>

      {/* Panel de 4 opciones */}
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card onClick={() => setBloqueActivo("perfil")} className="hover:shadow-xl cursor-pointer">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <User className="w-8 h-8 text-blue-700" />
            <span className="text-center font-medium">Mi Perfil</span>
          </CardContent>
        </Card>

        <Card onClick={() => setBloqueActivo("citas")} className="hover:shadow-xl cursor-pointer">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <CalendarDays className="w-8 h-8 text-green-600" />
            <span className="text-center font-medium">Citas Programadas</span>
          </CardContent>
        </Card>

        <Card onClick={() => setBloqueActivo("triaje")} className="hover:shadow-xl cursor-pointer">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <HeartPulse className="w-8 h-8 text-red-600" />
            <span className="text-center font-medium">Triaje</span>
          </CardContent>
        </Card>

        <Card onClick={() => setBloqueActivo("horario")} className="hover:shadow-xl cursor-pointer">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <Clock className="w-8 h-8 text-purple-600" />
            <span className="text-center font-medium">Horario</span>
          </CardContent>
        </Card>
      </div>

      {/* Subventanas dinámicas */}
      <div className="container mx-auto px-4">
        {bloqueActivo === "perfil" && <Perfil />}
        {/* Aquí puedes agregar los demás bloques luego: Citas, Triaje, Horario */}
      </div>
    </div>
  );
};

export default MedicoDashboard;
