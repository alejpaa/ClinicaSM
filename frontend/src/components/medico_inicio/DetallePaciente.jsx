import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DetallePaciente = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const id_admision = location.state?.id_admision;
  const [detalle, setDetalle] = useState(null);

  useEffect(() => {
    if (!id_admision) return;
    fetch(`http://localhost:4000/admision/obteneradmsion/${id_admision}`)
      .then((res) => res.json())
      .then((data) => setDetalle(data))
      .catch(() => setDetalle(null));
  }, [id_admision]);

  if (!detalle) {
    return (
      <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-xl shadow-2xl p-10 mt-16 max-w-2xl mx-auto border border-blue-200 animate-pulse">
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center tracking-tight flex items-center justify-center gap-2">
          <span className="inline-block w-3 h-3 bg-blue-400 rounded-full animate-bounce"></span>
          Cargando información del paciente...
        </h2>
        <div className="flex flex-col items-center gap-4">
          <div className="w-32 h-32 bg-blue-200 rounded-full animate-pulse mb-4"></div>
          <div className="w-3/4 h-6 bg-blue-200 rounded mb-2 animate-pulse"></div>
          <div className="w-2/3 h-6 bg-blue-100 rounded mb-2 animate-pulse"></div>
          <div className="w-1/2 h-6 bg-blue-100 rounded mb-2 animate-pulse"></div>
        </div>
        <button onClick={() => navigate(-1)} className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow font-semibold transition-all duration-200">
          Volver
        </button>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-12 mt-12 max-w-5xl mx-auto border border-blue-300">
      <h2 className="text-4xl font-extrabold text-blue-900 mb-10 text-center tracking-tight drop-shadow-lg">
        Informe Médico del Paciente
      </h2>

      {/* Paciente */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-300 pb-3 mb-6 flex items-center gap-3">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
          Información del Paciente
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-800 text-lg">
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
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-300 pb-3 mb-6 flex items-center gap-3">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
          Detalle de la Admisión
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-800 text-lg">
          <p><span className="font-semibold">Fecha de atención:</span> {detalle.fecha_atencion ? new Date(detalle.fecha_atencion).toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}</p>
          <p><span className="font-semibold">Hora de inicio:</span> {detalle.hora_inicio}</p>
          <p><span className="font-semibold">Estado:</span> <span className={`font-bold ${detalle.estado === 'alta' ? 'text-green-600' : detalle.estado === 'anulado' ? 'text-red-600' : 'text-yellow-600'}`}>{detalle.estado}</span></p>
          <p><span className="font-semibold">Motivo:</span> {detalle.motivo}</p>
          <p><span className="font-semibold">Subturno:</span> {detalle.sub_turno || 'N/A'}</p>
          <p><span className="font-semibold">Consultorio:</span> Habitación {detalle.num_habitacion}, Piso {detalle.piso}, Pabellón {detalle.pabellon}</p>
        </div>
      </section>

      {/* Médico */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-300 pb-3 mb-6 flex items-center gap-3">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
          Datos del Médico Tratante
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-800 text-lg">
          <p><span className="font-semibold">Nombre:</span> Dr. {detalle.nombre_medico} {detalle.apellido_medico}</p>
          <p><span className="font-semibold">Colegiatura:</span> {detalle.colegiatura}</p>
          <p><span className="font-semibold">Especialidad:</span> {detalle.nombre_especialidad}</p>
          <p><span className="font-semibold">Correo:</span> {detalle.correo_medico}</p>
          <p><span className="font-semibold">Teléfono:</span> {detalle.telefono_medico}</p>
        </div>
        <p className="mt-4 text-base italic text-blue-700 bg-blue-50 rounded px-4 py-3 shadow-inner border border-blue-100">{detalle.concepto_especialidad}</p>
      </section>

      {/* Departamento */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-300 pb-3 mb-6 flex items-center gap-3">
          <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
          Departamento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-800 text-lg">
          <p><span className="font-semibold">Nombre:</span> {detalle.nombre_departamento}</p>
          <p><span className="font-semibold">Rol del médico:</span> {detalle.rol_departamento}</p>
        </div>
      </section>

      {detalle.estado === 'activo' && detalle.peso && (
        <section className="mb-12">
          <h3 className="text-2xl font-bold text-blue-700 border-b-2 border-blue-300 pb-3 mb-6 flex items-center gap-3">
            <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
            Ficha de Triaje
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-800 text-lg">
            <p><span className="font-semibold">Peso:</span> {detalle.peso} kg</p>
            <p><span className="font-semibold">Talla:</span> {detalle.talla} cm</p>
            <p><span className="font-semibold">Temperatura:</span> {detalle.temperatura} °C</p>
            <p><span className="font-semibold">Presión Arterial:</span> {detalle.presion_arterial}</p>
            <p><span className="font-semibold">Frecuencia Cardíaca:</span> {detalle.frecuencia_cardiaca} lpm</p>
            <p><span className="font-semibold">Frecuencia Respiratoria:</span> {detalle.frecuencia_respiratoria} rpm</p>
            <p><span className="font-semibold">Saturación de Oxígeno:</span> {detalle.saturacion_oxigeno} %</p>
            <p><span className="font-semibold">Grupo Sanguíneo:</span> {detalle.grupo_sanguineo || 'No especificado'}</p>
          </div>
        </section>
      )}

      {/* Botón volver */}
      <div className="mt-12 text-center">
        <button onClick={() => navigate(-1)} className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-2xl shadow-lg text-xl font-bold tracking-wide transition-all duration-200">
          Volver
        </button>
      </div>
    </div>
  );
};

export default DetallePaciente;
