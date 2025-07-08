import { useState, useEffect } from "react"
import "./CitasProgramadas.css";
import { CartillaPrueba } from "./CartillaPrueba";
import { toast } from "react-toastify";

const CitasProgramadas = () => {
    const idPaciente = localStorage.getItem("id_paciente");
    const [citas, setCitas] = useState([]);
    const [especialidades, setEspecialidades] = useState([]);
    const [filtros, setFiltros] = useState({
        especialidad: "",
        fechaInicio: "",
        fechaFin: ""
    });

    useEffect(() => {
        const fetchCitasPendientes = async () => {
            try {
                const response = await fetch(`http://localhost:4000/paciente/citas_pendientes/${idPaciente}`,{credentials: 'include'});
                if (response.ok) {
                    const citas = await response.json();
                    setCitas(citas);
                }
            } catch (error) {
                console.error("Error al cargar las citas pendientes", error);
            }
        };
        if (idPaciente) {
            fetchCitasPendientes();
        }
    }, [idPaciente]);

    // Cargar especialidades de citas pendientes del usuario
    useEffect(() => {
        const fetchEspecialidades = async () => {
            try {
                const response = await fetch(`http://localhost:4000/paciente/especialidades_citas_pendientes/${idPaciente}`, {
                    credentials: 'include'
                });
                if (response.ok) {
                    const data = await response.json();
                    setEspecialidades(data);
                }
            } catch (error) {
                console.error("Error al cargar especialidades de citas pendientes", error);
            }
        };
        if (idPaciente) {
            fetchEspecialidades();
        }
    }, [idPaciente]);

    const refrescarCitas = async () => {
    try {
        const response = await fetch(`http://localhost:4000/paciente/citas_pendientes/${idPaciente}`, {
        credentials: 'include'
        });
        if (response.ok) {
        const data = await response.json();
        setCitas(data);
        }
    } catch (error) {
        console.error("Error al refrescar citas:", error);
    }
    };


    // Handler para cambios en los filtros
    const handleFiltroChange = (e) => {
        const { name, value } = e.target;
        setFiltros(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlerFiltrar = async () => {
    try {
         console.log("Filtrar clickeado", filtros);
        const response = await fetch("http://localhost:4000/paciente/filtrarProximasCitas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                idPaciente: idPaciente,
                especialidad: filtros.especialidad || null,
                fechaInicio: filtros.fechaInicio || null,
                fechaFin: filtros.fechaFin || null
            })
        });
        if (response.ok) {
            const data = await response.json();
            setCitas(data);
        } else {
            setCitas([]);
            // Opcional: mostrar mensaje de error
            // toast.error("No se encontraron citas con los filtros seleccionados.");
        }
    } catch (error) {
        console.error("Error al filtrar citas:", error);
        setCitas([]);
        // saldra error en la consola por como responde el back, pero si filtra
        // Opcional: mostrar mensaje de error
        // toast.error("Error al filtrar citas.");
    }
};
    
    return(
        <div className="contenedor-general">
            <div className="contendor-informacion">
                <h2 className="text-2xl font-bold mb-4">Citas Programadas</h2>
                <div className="contenedor-citas-programadas">
                    {citas.map((cita, index) => (
                        <div key={index}>
                            <CartillaPrueba cita={cita} onCitaActualizada={refrescarCitas}/>
                        </div>
                    ))}
                </div>
            </div>
            <div className="contenedor-filtros">
                <h2 className="titulo-filtros">Filtros</h2>

                {/* Especialidad (solo de citas pendientes) */}
                <div className="filtro-item">
                    <label htmlFor="especialidad">Especialidad:</label>
                    <select
                        id="especialidad"
                        name="especialidad"
                        className="filtro-input"
                        value={filtros.especialidad}
                        onChange={handleFiltroChange}
                    >
                        <option value="">Todas</option>
                        {especialidades.map((esp, index) => (
                            <option key={index} value={esp.nombre}>
                                {esp.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Intervalo de fechas */}
                <div className="filtro-fechas">
                    <div className="filtro-item">
                        <label htmlFor="fechaInicio">Desde:</label>
                        <input
                            type="date"
                            id="fechaInicio"
                            name="fechaInicio"
                            className="filtro-input"
                            value={filtros.fechaInicio}
                            onChange={handleFiltroChange}
                        />
                    </div>
                    <div className="filtro-item">
                        <label htmlFor="fechaFin">Hasta:</label>
                        <input
                            type="date"
                            id="fechaFin"
                            name="fechaFin"
                            className="filtro-input"
                            value={filtros.fechaFin}
                            onChange={handleFiltroChange}
                        />
                    </div>
                </div>

                <button className="btn-filtro" onClick={handlerFiltrar}>Aplicar Filtros</button>
            </div>
        </div>
    )
}

export default CitasProgramadas;