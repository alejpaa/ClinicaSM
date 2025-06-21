import "./SacarCita.css";
import { Input } from "../login-registro/Input";
import { Selector } from "../login-registro/Selector";
import { useEffect, useRef,useState } from "react";





export const SacarCita = () => {

    const [especialidades, setEspecialidades] = useState([]);
    const[doctores, setDoctores] = useState([]);
    const[horarios, setHorarios] = useState([]);

    const dniRef = useRef();
    const apellidoPaternoRef = useRef();
    const apellidoMaternoRef = useRef();
    const nombresRef = useRef();
    const especialidadRef = useRef();
    const doctorRef = useRef();
    const fechaRef = useRef();
    const motivoRef = useRef();
    const horaRef = useRef();

    const obtenerDoctoresPorEspecialidad = async (nombreEspecialidadSeleccionado) => {

    
    const especialidadSeleccionada = especialidades.find(
        (e) => e.nombre === nombreEspecialidadSeleccionado
    );

    const id_especialidad = especialidadSeleccionada?.id_especialidad;
    console.log("ID de especialidad seleccionada:", id_especialidad);
    try {
        const response = await fetch(`http://localhost:4000/especialidad/${id_especialidad}`, {
            credentials: 'include'
        });
        if (response.ok) {
            const data = await response.json();
            setDoctores(data);
        } else {
            console.error("Error al obtener doctores por especialidad:", response.statusText);
            return [];
        }
    }catch (error) {
        console.error("Error al obtener doctores por especialidad:", error);}
}

    useEffect(() => {
    const fetchInicial = async () => {
        const idPaciente = localStorage.getItem("id_paciente");
        if (idPaciente) {
            try {
                const response = await fetch(`http://localhost:4000/paciente/sesion_iniciada/${idPaciente}`, { credentials: 'include' });
                if (response.ok) {
                    const data = await response.json();
                    dniRef.current.value = data[0].dni;
                    apellidoPaternoRef.current.value = data[0].apellido_paterno;
                    apellidoMaternoRef.current.value = data[0].apellido_materno;
                    nombresRef.current.value = data[0].nombre;
                }
            } catch (err) {
                console.error("Error paciente:", err);
            }
        }

        try {
            const response = await fetch("http://localhost:4000/especialidad/", {
                credentials: 'include'
            });
            if (response.ok) {
                const data = await response.json();
                setEspecialidades(data);
                console.log("Especialidades cargadas:", data); 

            } else {
            }
        } catch (error) {
            console.error("Error al cargar especialidades", error);
        }
    };

    fetchInicial();
}, []);

    useEffect(() => {
        if (especialidades.length > 0) {
            const primeraEspecialidad = especialidades[0].nombre;
            obtenerDoctoresPorEspecialidad(primeraEspecialidad);
            setTimeout(() => {
                if (especialidadRef.current) {
                    especialidadRef.current.value = primeraEspecialidad;
                }
            }, 0);
        }
    }, [especialidades]);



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

                <Input label={"DNI"} name="dni" refInput={dniRef}  disabled = {true}/>
                <Input label={"Apellido Paterno"} name="apellido_paterno" refInput={apellidoPaternoRef} disabled = {true} />
                <Input label={"Apellido Materno"} name="apellido_materno" refInput={apellidoMaternoRef}  disabled = {true}/>
                <Input label={"Nombres"} name="nombres" refInput={nombresRef}  disabled = {true}/>
                <Selector label={"Especialidad"} options={especialidades.map((e) => e.nombre)} name="especialidad" selectRef={especialidadRef} onChange={(e) => obtenerDoctoresPorEspecialidad(e.target.value)}  />
                <Selector label={"Doctor"} options={doctores.length>0?doctores.map((e) => `${e.nombre} ${e.apellido}`) : ["No contamos con doctores para esta especialidad"]} name="doctor" selectRef={doctorRef} disabled={doctores.length === 0}/>
                <Input label={"Fecha"} type="date" name="fecha" refInput={fechaRef} />
                <Selector  label = {"Hora"} type="text" name="hora" selectRef={horaRef} />
                <Input label={"Motivo"} name="motivo" refInput={motivoRef} />

                <button onClick={handleSacarCita} className="boton-registrar">Sacar Cita</button>
            </div>
        </div>
    );
};

export default SacarCita;
