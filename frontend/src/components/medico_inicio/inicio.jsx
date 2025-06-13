import { useOutletContext } from 'react-router-dom';
import { useEffect } from 'react';

const Inicio = () => {
  const medico = useOutletContext();

  useEffect(() => {
    // Aquí puedes realizar múltiples consultas adicionales si lo necesitas
    // Por ejemplo, cargar notificaciones, agenda, etc. usando medico.id_medico
    // Ejemplo:
    // fetchNotificaciones(medico.id_medico);
    // fetchAgenda(medico.id_medico);
  }, [medico]);

  const fecha = new Date().toLocaleDateString("es-ES", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-white rounded-xl shadow p-6 text-center">
      <h2 className="text-xl font-bold text-blue-800">
        Bienvenido, Dr. {medico.nombre} {medico.apellido}
      </h2>
      <p className="text-gray-600 mt-2">Hoy es {fecha}</p>
      <p className="text-gray-500 mt-4">
        Selecciona una opción del panel superior para comenzar.
      </p>
    </div>
  );
};

export default Inicio;
