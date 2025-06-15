import { useState, useEffect } from "react"

import CartillaCitaPaciente from "./CartillaCitaPaciente";

const CitasProgramadas = () => {

    const idPaciente = localStorage.getItem("id_paciente");
    const [citas, setCitas] = useState([]);

    useEffect(() => {
        const fetchCitasPendientes = async () => {
            try {
                const response = await fetch(`http://localhost:4000/paciente/citas_pendientes/${idPaciente}`);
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

    return(
        
        <div>
            <h2 className="text-2xl font-bold mb-4">Citas Programadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {citas.map((cita, index) => (
                <CartillaCitaPaciente key={index} cita={cita} />
                
                ))}
            </div>
        </div>
    )
}

export default CitasProgramadas;