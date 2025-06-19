import "./SacarCita.css";
import { Input } from "../login-registro/Input";
import { Selector } from "../login-registro/Selector";
import { useRef } from "react";


export const SacarCita = () => {
    const dniRef = useRef();
    const apellidoPaternoRef = useRef();
    const apellidoMaternoRef = useRef();
    const nombresRef = useRef();
    const especialidadRef = useRef();
    const doctorRef = useRef();
    const fechaRef = useRef();
    const motivoRef = useRef();
    const horaRef = useRef();

    const handleSacarCita = () => {
        const data = {
            dni: dniRef.current.value,
            apellido_paterno: apellidoPaternoRef.current.value,
            apellido_materno: apellidoMaternoRef.current.value,
            nombres: nombresRef.current.value,
            especialidad: especialidadRef.current.value,
            doctor: doctorRef.current.value,
            fecha: fechaRef.current.value,
            motivo: motivoRef.current.value,
        };
        console.log("Datos de cita:", data);
        alert("Cita registrada (simulado)");
    };

    return (
        <div className="div-general">
            
            <div className="contenedor-cita">
                <h1 className="titulo">Sacar Cita Médica</h1>
                <h3 className="subtituloo">Ingresa tus datos para agendar una cita</h3>

                <Input label={"DNI"} name="dni" refInput={dniRef} />
                <Input label={"Apellido Paterno"} name="apellido_paterno" refInput={apellidoPaternoRef} />
                <Input label={"Apellido Materno"} name="apellido_materno" refInput={apellidoMaternoRef} />
                <Input label={"Nombres"} name="nombres" refInput={nombresRef} />
                <Selector label={"Especialidad"} options={["Cardiología", "Pediatría", "Dermatología"]} name="especialidad" selectRef={especialidadRef} />
                <Selector label={"Doctor"} options={["Dr. Juan Pérez", "Dra. Ana Torres"]} name="doctor" selectRef={doctorRef} />
                <Input label={"Fecha"} type="date" name="fecha" refInput={fechaRef} />
                <Selector  label = {"Hora"} type="text" name="hora" selectRef={horaRef} />
                <Input label={"Motivo"} name="motivo" refInput={motivoRef} />

                <button onClick={handleSacarCita} className="boton-registrar">Sacar Cita</button>
            </div>
        </div>
    );
};

export default SacarCita;
