import { useState } from "react";
import "./Inicio_paciente.css";
import { FaUser } from 'react-icons/fa';




export const Inicio_paciente = ({paciente})=>{
    return(
        <div className="inicio">
            <section className="dashboard">
                <div className="top-dashboard">
                    <p className="bienvenido">Bienvenido</p>
                    <p className="bienvenido">{paciente}</p>
                    <button className="boton-mi-info">
                    <FaUser style={{ marginRight: '8px' }} />
                    Mi información
                    </button>
                </div>
                <button className="boton-generico">Historial de citas</button>
                <button className="boton-generico">Citas programadas</button>
            </section>
            <section className="navegacion">
                <div className="opciones-superiores">
                    
                    <button className="boton-solicitar">Solicitar cita</button>
                    <button className="cerrar-sesion">Cerrar Sesión</button>
                    
                </div>
                <div className="informacion_principal">
                    <p className="subtitulo-historial">Historial de citas</p>
                </div>
            </section>
            

        </div>
    )
}