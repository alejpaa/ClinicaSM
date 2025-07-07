import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "../ui/card";
import {
  User,
  CalendarDays,
  HeartPulse,
  Clock,
  Building2,
  FileText,
  Users,
  LayoutGrid
} from "lucide-react";

const MedicoPanelOpciones = ({ medico }) => {
  const navigate = useNavigate();

  const esJefe = medico?.rol_departamento === "Director de Departamento" || medico?.rol_departamento === "Subdirector de departamento";

  return (
    <div className="container mx-auto px-4 mb-10">
      {/* Panel principal */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card onClick={() => navigate("perfil")} className="hover:shadow-xl cursor-pointer border-blue-600">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <User className="w-8 h-8 text-blue-700" />
            <span className="text-center font-medium">Mi Perfil</span>
          </CardContent>
        </Card>

        <Card onClick={() => navigate("cita")} className="hover:shadow-xl cursor-pointer border-blue-600">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <CalendarDays className="w-8 h-8 text-green-600" />
            <span className="text-center font-medium">Citas Programadas</span>
          </CardContent>
        </Card>

        <Card onClick={() => navigate("triaje")} className="hover:shadow-xl cursor-pointer border-blue-600">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <HeartPulse className="w-8 h-8 text-red-600" />
            <span className="text-center font-medium">Triaje</span>
          </CardContent>
        </Card>

        <Card onClick={() => navigate("horario")} className="hover:shadow-xl cursor-pointer border-blue-600">
          <CardContent className="p-6 flex flex-col items-center gap-2">
            <Clock className="w-8 h-8 text-purple-600" />
            <span className="text-center font-medium">Horario</span>
          </CardContent>
        </Card>
      </div>

      {/* Panel de administración */}
      {esJefe && (
        <div className="bg-white rounded-xl shadow-md p-6 border border-blue-100">
          <h3 className="text-lg font-semibold text-blue-800 mb-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-blue-600" />
              {`Panel de Administración del ${medico.nombre_departamento ? ' ' + medico.nombre_departamento : ''}`}
            </span>
            <span className="text-sm text-gray-600 font-normal">
              ({medico.rol_departamento})
            </span>
          </h3>


          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Card onClick={() => navigate("historial-pacientes")} className="hover:shadow-xl cursor-pointer">
              <CardContent className="p-5 flex flex-col items-center gap-2">
                <FileText className="w-7 h-7 text-blue-500" />
                <span className="text-center text-sm font-medium">Historial de Pacientes</span>
              </CardContent>
            </Card>

            <Card
                onClick={() =>
                  navigate("administrar-medicos", {
                    state: { idDepartamento: medico.id_departamento }
                  })
                }
                className="hover:shadow-xl cursor-pointer"
              >
                <CardContent className="p-5 flex flex-col items-center gap-2">
                  <Users className="w-7 h-7 text-emerald-600" />
                  <span className="text-center text-sm font-medium">Administrar Médicos</span>
                </CardContent>
              </Card>

            <Card onClick={() => navigate("administrar-horarios")} className="hover:shadow-xl cursor-pointer">
              <CardContent className="p-5 flex flex-col items-center gap-2">
                <Clock className="w-7 h-7 text-indigo-600" />
                <span className="text-center text-sm font-medium">Administrar Horarios</span>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicoPanelOpciones;
