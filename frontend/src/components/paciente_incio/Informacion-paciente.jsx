import { Input } from "../login-registro/Input"
import { Selector } from "../login-registro/Selector"
import "./Informacion-paciente.css"
import { FaEdit } from 'react-icons/fa';
import { FaSave } from 'react-icons/fa';
import { useEffect,useState,useRef } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Informacion_paciente = () =>{

    const [tiposSangre, setTiposSangre] = useState([]);
    const [editandoIdentificacion, setEditandoIdentificacion] = useState(false);
    const [editandoSalud, setEditandoSalud] = useState(false);
    const [editandoContrasena, setEditandoContrasena] = useState(false);


    const ApellPaterRef = useRef();
    const ApellMaterRef = useRef();
    const nombresRef = useRef();
    const correoRef = useRef();
    const telefonoRef = useRef();
    const dniRef = useRef();
    const direcRef = useRef();
    const fechaNacRef = useRef();
    const sexoRef = useRef();
    const sangreRef = useRef();
    const nuevaContraRef = useRef();
    const repetirContraRef = useRef();


    useEffect(() => {
        
        const fetchInfoPaciente = async () => {
            const idPaciente = localStorage.getItem("id_paciente");
            if (!idPaciente) {
                console.error("No se encontró el ID del paciente en localStorage");
                return;
            }

            try {
                const response = await fetch(`http://localhost:4000/paciente/sesion_iniciada/${idPaciente}`,
                    {credentials: 'include'}
                );
                if (response.ok) {
                    const data = await response.json();
                    // Manejar tanto la respuesta como objeto directo o array (compatibilidad)
                    const paciente = Array.isArray(data) ? data[0] : data;
                    ApellPaterRef.current.value = paciente.apellido_paterno;
                    ApellMaterRef.current.value = paciente.apellido_materno;
                    nombresRef.current.value = paciente.nombre;
                    correoRef.current.value = paciente.correo;
                    telefonoRef.current.value = paciente.telefono;
                    dniRef.current.value = paciente.dni;
                    direcRef.current.value = paciente.direccion;
                    fechaNacRef.current.value = paciente.fecha_nacimiento.slice(0, 10);
                    sexoRef.current.value = paciente.sexo; // Asignar un valor por defecto si es null
                    sangreRef.current.value = paciente.grupo_sanguineo ? paciente.sexo : "No identificado";
                    nuevaContraRef.current.value = "";
                    repetirContraRef.current.value = "";
                    console.log("Información del paciente cargada 2:", data);

                } else {
                    console.error("Error al cargar la información del paciente:", response.statusText);
                }
            } catch (error) {
                console.error("Error al cargar la información del paciente", error);
            }
        } 
        fetchInfoPaciente();
    }, []);

    useEffect(() => {
    const fetchTiposSangre = async () => {
        try {
        const response = await fetch("http://localhost:4000/grupoSanguineo/");
        if (response.ok) {
            const data = await response.json();
            data.push({ id: 8, nombre: "No identificado" }); // Agregar opción por defecto
            setTiposSangre(data);
            console.log("Sangres cargadas:", tiposSangre);
        }
        } catch (error) {
        console.error("Error al cargar especialidades", error);
        }
    };
    fetchTiposSangre();
    }, []);

const handlerActualizarDatos = async () => {
    const idPaciente = localStorage.getItem("id_paciente");
    if (!idPaciente) {
        toast.error("No se encontró el ID del paciente.");
        return;
    }

    const actApellPat = ApellPaterRef.current.value;
    const actApellMat = ApellMaterRef.current.value;
    const actNombres = nombresRef.current.value;
    const actCorreo = correoRef.current.value;
    const actTelefono = telefonoRef.current.value;
    const actDireccion = direcRef.current.value;
    const actSangre = tiposSangre.find(grupo => grupo.nombre === sangreRef.current.value)?.id || null;

    // Contraseña
    let nuevaContra = nuevaContraRef.current.value;
    let repetirContra = repetirContraRef.current.value;
    if (nuevaContra || repetirContra) {
        if (nuevaContra !== repetirContra) {
            toast.error("Las contraseñas no coinciden.");
            return;
        }
    } else {
        nuevaContra = null;
    }

    const datosActualizar = {
        correo: actCorreo,
        contraseña: nuevaContra,
        nombre: actNombres,
        apellido_paterno: actApellPat,
        apellido_materno: actApellMat,
        direccion: actDireccion,
        telefono: actTelefono,
        id_tipo_sangre: actSangre
    };

    try {
        const response = await fetch(`http://localhost:4000/paciente/actualizar/${idPaciente}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(datosActualizar)
        });

        if (response.ok) {
            toast.success("Datos actualizados correctamente.");
            // Opcional: recargar datos o refrescar la página
            setEditandoIdentificacion(false);
            setEditandoSalud(false);
            setEditandoContrasena(false);

        } else {
            const error = await response.json();
            toast.error(error.message || "No se pudieron actualizar los datos.");
        }
    } catch (error) {
        toast.error("Error al actualizar los datos.");
    }
};

    return(
        <div className="contenedor">
            <section className="Identificacion">
                <div className="contenedor-subtitulo-edicion">
                    <h2 className="titulo-sec">Detalles del paciente e identificacion</h2>
                    <button className="boton-actualizar" onClick={() => setEditandoIdentificacion(!editandoIdentificacion)}>
                        <FaEdit size={20} />
                    </button>
                </div>
                <div className="contenedor-inputs">
                    <Input label={"Apellido Paterno"} refInput={ApellPaterRef} disabled={!editandoIdentificacion}/>
                    <Input label={"Apellido Materno"} refInput={ApellMaterRef} disabled={!editandoIdentificacion}/>
                </div>
                <div className="contenedor-inputs">
                    <Input label={"Nombres"} refInput={nombresRef} disabled={!editandoIdentificacion}/>
                    <Input label={"Correo Electrónico"} refInput={correoRef} disabled={!editandoIdentificacion}/>
                </div>
                <div className="contenedor-inputs">
                    <Input label={"Teléfono"} refInput={telefonoRef} disabled={!editandoIdentificacion}/>
                    <Input label={"DNI/Identificación"}refInput={dniRef} disabled={!editandoIdentificacion}/>
                </div>
                    <Input label={"Dirección"} refInput={direcRef} disabled={!editandoIdentificacion}/>
            </section>
            <section className="informacion-de-salud">
                <div className="contenedor-subtitulo-edicion">
                    <h2 className="titulo-sec">informacion de salud e identidad</h2>
                    <button className="boton-actualizar" onClick={() => setEditandoSalud(!editandoSalud)}>
                        <FaEdit size={20} />
                    </button>
                </div>
                <div className="contenedor-inputs">
                    <Input type={"date"} label={"Fecha de Nacimiento"} refInput={fechaNacRef} disabled={!editandoSalud}/>
                    <Selector label={"Sexo"} selectRef={sexoRef} options={["Masculino","Femenino"]} disabled={!editandoSalud}/>
                </div>
                
                <Selector label={"Grupo Sanguíneo"} selectRef={sangreRef} 
                    options={tiposSangre.map(grupo => grupo.nombre)} disabled={!editandoSalud}
                />
                
            </section>
            <section className="gestion-contraseña">
                <div className="contenedor-inputs">
                    <h2 className="titulo-sec">Gestión de contraseña</h2>
                    <button className="boton-actualizar" onClick={() => setEditandoContrasena(!editandoContrasena)}>
                        <FaEdit size={20} />
                    </button>
                </div>
                <div className="contenedor-inputs" >
                    <Input label={"Nueva contraseña"} type={"password"} refInput={nuevaContraRef} disabled={!editandoContrasena}/>
                    <Input label={"Confirmar nueva contraseña"} type={"password"} refInput={repetirContraRef} disabled={!editandoContrasena}/>
                </div>
                
            </section>
            <div className="contenedor-guadar-cambios">
                <button className="guardar-cambios" onClick={handlerActualizarDatos}>
                <FaSave style={{ marginRight: '8px' }} />
                Guardar todos los cambios
                </button>
            </div>
            
        </div>
    )
}