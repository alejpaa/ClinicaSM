    import  { useState, useRef, useEffect } from "react";
    import { ClipboardList, ChevronDown, ChevronUp } from "lucide-react";
    import "./CardExpandible.css";   // ← mismos estilos que ya tienes

    /* ---------- DATOS DE PRUEBA ---------- */
    const dummyCita = {
    fecha : "2025-08-15T10:00:00",
    doctor: "Dr. Juan Pérez",
    lugar : "Consultorio 3 · Clínica Central",
    motivo: "Consulta General",
    estado: "pendiente",
    };

    /* ----------- COMPONENTE -------------- */
 const CartillaCitaPaciente = ({cita})=> {
    const [open, setOpen] = useState(false);
    const bodyRef = useRef(null);

    /* animar altura AUTO -> scrollHeight */
    useEffect(() => {
        const el = bodyRef.current;
        if (!el) return;
        if (open) {
        el.style.maxHeight = el.scrollHeight + "px";
        el.style.opacity   = 1;
        } else {
        el.style.maxHeight = "0px";
        el.style.opacity   = 0;
        }
    }, [open]);


    return (
        <section className="card">
        {/* Encabezado */}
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
            <p>Fecha:{cita.fecha_atencion} </p>
        </div>
        {/* Detalles ocultos */}
        <div ref={bodyRef} className={`card__body ${open ? "visible" : ""}`} >
            <p><strong>Consultorio: {cita.num_habitacion}</strong>  </p>
            <p><strong>Doctor: {`${cita.nombre} ${cita.apellido}`}</strong> </p>
            <p><strong>Dias faltantes: {cita.dias_faltantes}</strong> </p>
        </div>

        {/* Botón toggle */}
        <button
            type="button"
            className="card__toggle"
            onClick={() => setOpen(!open)}
        >
            {open ? "Menos información" : "Más información"}
            {open ? <ChevronUp  className="card__chevron" />
                : <ChevronDown className="card__chevron" />}
        </button>
        </section>
    );
    }
export default CartillaCitaPaciente