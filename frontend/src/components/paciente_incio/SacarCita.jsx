import "./SacarCita.css";
import { Input } from "../login-registro/Input";
import { Selector } from "../login-registro/Selector";
import { useEffect, useRef,useState } from "react";
import { useParams, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';




export const SacarCita = () => {

    const location = useLocation();
    const id_paciente = localStorage.getItem("id_paciente");
    const [especialidades, setEspecialidades] = useState([]);
    const[doctores, setDoctores] = useState([]);
    const[fechas, setFechas] = useState([]);
    const[horarios, setHorarios] = useState([]);
   const [idMedicoSeleccionado, setIdMedicoSeleccionado] = useState(null);
   const [subTurnoSeleccionado, setSubTurnoSeleccionado] = useState(null);
   const [especialidadInicial, setEspecialidadInicial] = useState(null);


    const dniRef = useRef();
    const apellidoPaternoRef = useRef();
    const apellidoMaternoRef = useRef();
    const nombresRef = useRef();
    const especialidadRef = useRef();
    const doctorRef = useRef();
    const fechaRef = useRef();
    const motivoRef = useRef();
    const horaRef = useRef();

    function formatearFecha(fechaEs) {
    const [dia, mes, anio] = fechaEs.split('/');
    return `${anio}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
    }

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
            if (data.length > 0 && data[0].id_medico) {
            setIdMedicoSeleccionado(data[0].id_medico); // Esto ya dispara obtenerFechasPorDoctor
            } else {
            setIdMedicoSeleccionado(null);
            setFechas([]);
}
        } else {
            console.error("Error al obtener doctores por especialidad:", response.statusText);
            return [];
        }
    }catch (error) {
        console.error("Error al obtener doctores por especialidad:", error);}
}

    const obtenerFechasPorDoctor = async (idDoctor) => {
    try {
        const response = await fetch(`http://localhost:4000/medico/fechasDisponibles/${idDoctor}`, {
            credentials: 'include'
        });
        if (response.ok) {
            const data = await response.json();
            setFechas(data);
            console.log("Horarios obtenidos:", data);
        } else {
            console.error("Error al obtener horarios para doctor:", response.statusText);
        }
    }catch (error) {
        console.error("Error al obtener fechas por doctor:", error);
    }
    };

    const obtenerHorariosDisponibles = async (idDoctor, fechaSeleccionada) => {
    try {
        const response = await fetch(`http://localhost:4000/admision/obtenerhorarios/${idDoctor}/${fechaSeleccionada}`, {
            credentials: 'include'
        });
        if (response.ok) {
            const data = await response.json();
            setHorarios(data);
            console.log(`id docotor: ${idDoctor}, fecha seleccionada: ${fechaSeleccionada}`);
            console.log("Intervalo de horarios obtenidos:", data);
        } else {
            console.error("Error al obtener horarios para doctor:", response.statusText);
        }
    } catch (error) {
        console.error("Error al obtener horarios disponibles:", error);
    }
    };

    useEffect(() => {
    // Extraer especialidad de la URL si viene desde una especialidad específica
    const searchParams = new URLSearchParams(location.search);
    const especialidadDesdeUrl = searchParams.get('especialidad');
    if (especialidadDesdeUrl) {
        setEspecialidadInicial(decodeURIComponent(especialidadDesdeUrl));
    }

    const fetchInicial = async () => {
        const idPaciente = localStorage.getItem("id_paciente");
        if (idPaciente) {
            try {
                const response = await fetch(`http://localhost:4000/paciente/sesion_iniciada/${idPaciente}`, { credentials: 'include' });
                if (response.ok) {
                    const data = await response.json();
                    // Manejar tanto la respuesta como objeto directo o array (compatibilidad)
                    const paciente = Array.isArray(data) ? data[0] : data;
                    dniRef.current.value = paciente.dni;
                    apellidoPaternoRef.current.value = paciente.apellido_paterno;
                    apellidoMaternoRef.current.value = paciente.apellido_materno;
                    nombresRef.current.value = paciente.nombre;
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
            let especialidadParaSeleccionar;
            
            // Si hay una especialidad inicial desde la URL, úsala
            if (especialidadInicial) {
                const especialidadEncontrada = especialidades.find(
                    esp => esp.nombre.toLowerCase() === especialidadInicial.toLowerCase()
                );
                especialidadParaSeleccionar = especialidadEncontrada ? especialidadEncontrada.nombre : especialidades[0].nombre;
            } else {
                // Si no, usa la primera especialidad
                especialidadParaSeleccionar = especialidades[0].nombre;
            }
            
            obtenerDoctoresPorEspecialidad(especialidadParaSeleccionar);
            setTimeout(() => {
                if (especialidadRef.current) {
                    especialidadRef.current.value = especialidadParaSeleccionar;
                }
            }, 0);
        }
    }, [especialidades, especialidadInicial]);

    useEffect(() => {
    if (idMedicoSeleccionado !== null) {
        setFechas([]); 
        obtenerFechasPorDoctor(idMedicoSeleccionado);
    }
    }, [idMedicoSeleccionado]);

    const handleSacarCita = async () => {
        const motivo = motivoRef.current.value;
        const horaSeleccionada = horaRef.current.value;

        if (!horaSeleccionada || !fechaRef.current.value || !doctorRef.current.value || !especialidadRef.current.value) {
            toast.error("Por favor, completa todos los campos.");
            return;
        }

        const fechaSeleccionada = fechaRef.current.value;

        const citaData = {
            idPaciente: id_paciente,
            idmedico: idMedicoSeleccionado,
            idsubturno: subTurnoSeleccionado, 
            fechaatencion: formatearFecha(fechaSeleccionada),
            motivo: motivo,
        };

        try {
            const response = await fetch("http://localhost:4000/admision/sacarcita", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: 'include',
                body: JSON.stringify(citaData)
            });

            if (response.ok) {
                toast.success("Cita médica agendada exitosamente.");
                // Puedes limpiar los campos o redirigir aquí si lo deseas
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || "Error al agendar la cita.");
            }
        } catch (error) {
            console.error("Error al sacar cita:", error);
            toast.error("No se pudo agendar la cita. Inténtalo de nuevo más tarde.");
        }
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
                <Selector label={"Doctor"} options={doctores.length>0?doctores.map((e) => `${e.nombre} ${e.apellido}`) : ["No contamos con doctores para esta especialidad"]} name="doctor" selectRef={doctorRef} disabled={doctores.length === 0}
                 onChange={(e) => {
                const nombreCompleto = e.target.value;
                const doctorSeleccionado = doctores.find(
                    (d) => `${d.nombre} ${d.apellido}` === nombreCompleto
                );
                if (doctorSeleccionado) {
                     setIdMedicoSeleccionado(doctorSeleccionado.id_medico);
                } else {
                    setIdMedicoSeleccionado(null);
                    setFechas([]);
                }
                }}/>
                <Selector label={"Fecha"} type="date" name="fecha" options={fechas?fechas.map(f => new Date(f.fecha).toLocaleDateString('es-PE')):["no hay fechas programadas"]} selectRef={fechaRef} disabled={doctores.length === 0}
                    onChange={(e) => {
                    const fechaSeleccionada = e.target.value;
                    if (fechaSeleccionada && idMedicoSeleccionado) {
                    const fechaFormateada = formatearFecha(fechaSeleccionada);
                    obtenerHorariosDisponibles(idMedicoSeleccionado, fechaFormateada);
                    }
                }}/>
                <Selector  label = {"Hora"} type="text" name="hora" selectRef={horaRef} options={horarios.length>0 ? horarios.map(h => `${h.hora_inicio} - ${h.hora_fin}`) : ["No hay horarios disponibles"]} disabled={horarios.length === 0}
                    onChange={(e) => {
                        const seleccion = e.target.value;
                        const encontrado = horarios.find(
                        (h) => `${h.hora_inicio} - ${h.hora_fin}` === seleccion
                        );
                        if (encontrado) {
                        setSubTurnoSeleccionado(encontrado.id_sub_turno)
                        console.log("Sub turno seleccionado:", encontrado.id_sub_turno);
                        } else {
                        setSubTurnoSeleccionado(null);
                        }
                    }}
                />
                <Input label={"Motivo"} name="motivo" refInput={motivoRef} />

                <button onClick={handleSacarCita} className="boton-registrar">Sacar Cita</button>
            </div>
        </div>
    );
};

export default SacarCita;
