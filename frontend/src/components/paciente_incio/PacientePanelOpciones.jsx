import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "../ui/card";
import { User, CalendarDays, HeartPulse, Clock,Stethoscope,ClipboardList   } from "lucide-react";

const PacientePanelOpciones = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
      <Card onClick={() => navigate("mi_informacion")} className="hover:shadow-xl cursor-pointer border-blue-600">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <User className="w-8 h-8 text-blue-700" />
          <span className="text-center font-medium">Mi Perfil</span>
        </CardContent>
      </Card>

      <Card onClick={() => navigate("citas_programadas")} className="hover:shadow-xl cursor-pointer border-blue-600">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <CalendarDays className="w-8 h-8 text-green-600" />
          <span className="text-center font-medium">Citas Programadas</span>
        </CardContent>
      </Card>

      <Card onClick={() => navigate("historial_citas")} className="hover:shadow-xl cursor-pointer border-blue-600">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <ClipboardList className="w-8 h-8 text-red-600" />
          <span className="text-center font-medium">Historial de citas</span>
        </CardContent>
      </Card>

      <Card onClick={() => navigate("mis_doctores")} className="hover:shadow-xl cursor-pointer border-blue-600">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <Stethoscope className="w-8 h-8 text-purple-600" />
          <span className="text-center font-medium">Sacar Cita</span>
        </CardContent>
      </Card>
    </div>
  );
};

export default PacientePanelOpciones;
