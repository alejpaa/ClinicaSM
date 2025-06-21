import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DetallePaciente = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const id_admision = location.state?.id_admision;
  const [detalle, setDetalle] = useState(null);
  const [triaje, setTriaje] = useState(null);

  useEffect(() => {
    if (!id_admision) return;
    fetch(`http://localhost:4000/admision/obteneradmsion/${id_admision}`)
      .then((res) => res.json())
      .then((data) => setDetalle(data))
      .catch(() => setDetalle(null));
  }, [id_admision]);

  useEffect(() => {
    if (
      detalle?.estado === "alta" &&
      detalle?.tiene_triaje &&
      id_admision
    ) {
      fetch(`http://localhost:4000/triaje/por-admision/${id_admision}`)
        .then((res) => res.json())
        .then((data) => setTriaje(data))
        .catch(() => setTriaje(null));
    }
  }, [detalle, id_admision]);

  if (!detalle) {
    return (
      <div className="bg-white rounded-xl shadow p-6 mt-8 text-center">
        <h2 className="text-xl font-bold text-blue-800 mb-4">Detalle de Admisión</h2>
        <p className="text-gray-600">No se pudo cargar la información del paciente.</p>
        <button onClick={() => navigate(-1)} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Volver
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-10 mt-10 max-w-4xl mx-auto border border-blue-200">
      <h2 className="text-3xl font-extrabold text-blue-900 mb-8 text-center tracking-tight">
        Informe Médico del Paciente
      </h2>

      {/* Paciente */}
      <section className="mb-10">
        <h3 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
          Información del Paciente
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800 text-base">
          <p><span className="font-semibold">Nombre:</span> {detalle.nombre_paciente} {detalle.apellido_paterno} {detalle.apellido_materno}</p>
          <p><span className="font-semibold">DNI:</span> {detalle.dni}</p>
          <p><span className="font-semibold">Sexo:</span> {detalle.sexo}</p>
          <p><span className="font-semibold">Edad:</span> {detalle.edad} años</p>
          <p><span className="font-semibold">Teléfono:</span> {detalle.telefono_paciente}</p>
          <p><span className="font-semibold">Correo:</span> {detalle.correo_paciente}</p>
          <p><span className="font-semibold">Dirección:</span> {detalle.direccion}</p>
          <p><span className="font-semibold">Grupo Sanguíneo:</span> {detalle.grupo_sanguineo || 'No especificado'}</p>
        </div>
      </section>

      {/* Admisión */}
      <section className="mb-10">
        <h3 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
          Detalle de la Admisión
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800 text-base">
          <p><span className="font-semibold">Fecha de atención:</span> {detalle.fecha_atencion}</p>
          <p><span className="font-semibold">Hora de inicio:</span> {detalle.hora_inicio}</p>
          <p><span className="font-semibold">Estado:</span> <span className={`font-bold ${detalle.estado === 'alta' ? 'text-green-600' : detalle.estado === 'anulado' ? 'text-red-600' : 'text-yellow-600'}`}>{detalle.estado}</span></p>
          <p><span className="font-semibold">Motivo:</span> {detalle.motivo}</p>
          <p><span className="font-semibold">Subturno:</span> {detalle.sub_turno || 'N/A'}</p>
          <p><span className="font-semibold">Consultorio:</span> Habitación {detalle.num_habitacion}, Piso {detalle.piso}, Pabellón {detalle.pabellon}</p>
        </div>
      </section>

      {/* Médico */}
      <section className="mb-10">
        <h3 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
          Datos del Médico Tratante
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800 text-base">
          <p><span className="font-semibold">Nombre:</span> Dr. {detalle.nombre_medico} {detalle.apellido_medico}</p>
          <p><span className="font-semibold">Colegiatura:</span> {detalle.colegiatura}</p>
          <p><span className="font-semibold">Especialidad:</span> {detalle.nombre_especialidad}</p>
          <p><span className="font-semibold">Correo:</span> {detalle.correo_medico}</p>
          <p><span className="font-semibold">Teléfono:</span> {detalle.telefono_medico}</p>
        </div>
        <p className="mt-3 text-sm italic text-blue-600 bg-blue-50 rounded px-3 py-2 shadow-inner">{detalle.concepto_especialidad}</p>
      </section>

      {/* Departamento */}
      <section className="mb-10">
        <h3 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
          Departamento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800 text-base">
          <p><span className="font-semibold">Nombre:</span> {detalle.nombre_departamento}</p>
          <p><span className="font-semibold">Rol del médico:</span> {detalle.rol_departamento}</p>
        </div>
      </section>

      {/* Triaje (solo si hay y en estado alta) */}
      {detalle.estado === 'alta' && detalle.tiene_triaje && triaje && (
        <section className="mb-10">
          <h3 className="text-xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2 mb-4 flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
            Ficha de Triaje
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800 text-base">
            <p><span className="font-semibold">Peso:</span> {triaje.peso} kg</p>
            <p><span className="font-semibold">Talla:</span> {triaje.talla} cm</p>
            <p><span className="font-semibold">Temperatura:</span> {triaje.temperatura} °C</p>
            <p><span className="font-semibold">Presión Arterial:</span> {triaje.presion_arterial}</p>
            <p><span className="font-semibold">Frecuencia Cardíaca:</span> {triaje.frecuencia_cardiaca} lpm</p>
            <p><span className="font-semibold">Frecuencia Respiratoria:</span> {triaje.frecuencia_respiratoria} rpm</p>
            <p><span className="font-semibold">Saturación de Oxígeno:</span> {triaje.saturacion_oxigeno} %</p>
            <p><span className="font-semibold">Grupo Sanguíneo:</span> {triaje.grupo_sanguineo || 'No especificado'}</p>
          </div>
        </section>
      )}

      {/* Botón volver */}
      <div className="mt-10 text-center">
        <button onClick={() => navigate(-1)} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg shadow-lg text-lg font-semibold transition-all duration-200">
          Volver
        </button>
      </div>
    </div>
  );
};

export default DetallePaciente;
