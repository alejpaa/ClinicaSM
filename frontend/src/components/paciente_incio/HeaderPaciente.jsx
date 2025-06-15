import React from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const HeaderPaciente = ({ nombrePaciente }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const fecha = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="bg-blue-800 py-2 px-4 rounded-b-2xl shadow-lg shadow-blue-300 mb-6">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo y título */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white" /> {/* Logo de ejemplo */}
          <div>
            <h1 className="text-white text-xl font-semibold">Clínica San Marcos</h1>
            <p className="text-blue-200 text-sm">{fecha}</p>
          </div>
        </div>

        {/* Nombre del médico y botón logout */}
        <div className="flex items-center gap-4">
          <span className="text-white font-medium">{nombrePaciente}</span>
          <Button
            variant="outline"
            className="flex items-center gap-2 text-white hover:text-blue-900 hover:bg-blue-200 transition"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </Button>
        </div>
      </div>
    </header>
  );
};

export default HeaderPaciente;
