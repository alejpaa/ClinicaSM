import "./CartillaPrueba.css";
import { ClipboardList, ChevronDown, ChevronUp } from "lucide-react";


/*const dummyCita = {
    fecha_atencion : "2025-08-15T10:00:00",
    doctor: "Dr. Juan Pérez",
    lugar : "Consultorio 3 · Clínica Central",
    motivo: "Consulta General",
    estado: "pendiente",
    especialidad: "Medicina General",
    num_habitacion: "3",
    nombre : "gicnarlo",
    apellido: "gicnarlo",
    dias_faltantes: 5,
    motivo: "Chequeo anual",
};*/



export const CartillaPrueba = ({cita}) => {
  return (
    <div className="contenedor">
      <header className="card__header">
            <ClipboardList className="card__icon" />
            <div>
            <h3 className="card__title">
                {cita.especialidad}
            </h3>
            <p className="card__subtitle">{new Date(cita.fecha_atencion).toLocaleString("es-PE", {
                dateStyle: "short",
            })}
            </p>
            </div>
        </header>
      <div className="card__info">
            <p><strong>Consultorio: {cita.num_habitacion}</strong>  </p>
            <p><strong>Doctor: {`${cita.nombre} ${cita.apellido}`}</strong> </p>
            <p><strong>Dias faltantes: {cita.dias_faltantes}</strong> </p>
            <p><strong>Motivo: {cita.motivo}</strong> </p>
      </div>
    </div>
  );
}
