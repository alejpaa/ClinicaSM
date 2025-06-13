import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "../ui/card";
import { User, CalendarDays, HeartPulse, Clock } from "lucide-react";

const MedicoPanelOpciones = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
      <Card onClick={() => navigate("perfil")} className="hover:shadow-xl cursor-pointer">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <User className="w-8 h-8 text-blue-700" />
          <span className="text-center font-medium">Mi Perfil</span>
        </CardContent>
      </Card>

      <Card onClick={() => navigate("cita")} className="hover:shadow-xl cursor-pointer">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <CalendarDays className="w-8 h-8 text-green-600" />
          <span className="text-center font-medium">Citas Programadas</span>
        </CardContent>
      </Card>

      <Card onClick={() => navigate("triaje")} className="hover:shadow-xl cursor-pointer">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <HeartPulse className="w-8 h-8 text-red-600" />
          <span className="text-center font-medium">Triaje</span>
        </CardContent>
      </Card>

      <Card onClick={() => navigate("horario")} className="hover:shadow-xl cursor-pointer">
        <CardContent className="p-6 flex flex-col items-center gap-2">
          <Clock className="w-8 h-8 text-purple-600" />
          <span className="text-center font-medium">Horario</span>
        </CardContent>
      </Card>
    </div>
  );
};

export default MedicoPanelOpciones;
