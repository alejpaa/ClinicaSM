// src/pages/Subturno.jsx
import React from "react";
import { useParams } from "react-router-dom";

const Turno = () => {
  const { id, id_turno } = useParams();

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        Subturnos del Turno #{id_turno} del Médico #{id}
      </h2>
      {/* Aquí tú cargarás los 8 subturnos */}
    </div>
  );
};

export default Turno;
