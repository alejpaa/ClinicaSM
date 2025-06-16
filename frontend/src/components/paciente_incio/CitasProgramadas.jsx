import { useState, useEffect } from "react"
import "./CitasProgramadas.css";
import { CartillaPrueba } from "./CartillaPrueba";

const CitasProgramadas = () => {

    const idPaciente = localStorage.getItem("id_paciente");
    const [citas, setCitas] = useState([]);
    const [especialidades, setEspecialidades] = useState([]);

    useEffect(() => {
        const fetchCitasPendientes = async () => {
            try {
                const response = await fetch(`http://localhost:4000/paciente/citas_pendientes/${idPaciente}`,{credentials: 'include'}
                    
                );
                if (response.ok) {
                    const citas = await response.json();
                    console.log("Citas pendientes cargadas:", citas); // Debug
                    setCitas(citas);
                    console.log("Citas pendientes cargadas:", citas);
                }
            } catch (error) {
                console.error("Error al cargar las citas pendientes", error);
            }
        };
        if (idPaciente) {
            console.log("ID del paciente:", idPaciente); // Debug
            fetchCitasPendientes();
        } else {
            console.error("No se encontró el ID del paciente en localStorage");
        }
        

    }, [idPaciente]);

    useEffect(() => {
    const fetchEspecialidades = async () => {
        try {
        const response = await fetch("http://localhost:4000/especialidad/",{
            credentials: 'include'
        });
        if (response.ok) {
            const data = await response.json();
            setEspecialidades(data);
            console.log("Especialidades cargadas:", data);
        }
        } catch (error) {
        console.error("Error al cargar especialidades", error);
        }
    };
    fetchEspecialidades();
    }, []);

    return(
        
        <div className="contenedor-general">
            <div className="contendor-informacion">
                <h2 className="text-2xl font-bold mb-4">Citas Programadas</h2>
                <div className="contenedor-citas-programadas">
                    {citas.map((cita, index) => (
                    <div key={index}> {/*este div permite aplicar gap*/}
                        <CartillaPrueba cita={cita} />
                    </div>
                    ))}
                </div>
            </div>
            <div className="contenedor-filtros">
                <h2 className="titulo-filtros">Filtros</h2>

                {/*especialidad*/}
                <div className="filtro-item">
                    <label htmlFor="especialidad">Especialidad:</label>
                    <select id="especialidad" className="filtro-input">
                        {especialidades.map((esp, index) => (
                            <option key={index} value={esp.nombre}>
                            {esp.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/*intervalo de fechas*/}
                <div className="filtro-fechas">
                    <div className="filtro-item">
                        <label htmlFor="fechaInicio">Desde:</label>
                        <input type="date" id="fechaInicio" className="filtro-input" />
                    </div>

                    <div className="filtro-item">
                    <label htmlFor="fechaFin">Hasta:</label>
                    <input type="date" id="fechaFin" className="filtro-input" />
                    </div>
                </div>

                {/* Fecha única */}
                <div className="filtro-item">
                    <label htmlFor="fechaUnica">Fecha exacta:</label>
                    <input type="date" id="fechaUnica" className="filtro-input" />
                </div>
                <button className="btn-filtro">Aplicar Filtros</button>
            </div>

            
        </div>
    )
}

export default CitasProgramadas;