import { useState } from "react";
import "./Inicio_paciente.css";
import { FaUser } from 'react-icons/fa';
import imagen from '../../assets/logo_clinica.png';
import { MdLocalHospital } from 'react-icons/md';
import { Informacion_paciente } from "./Informacion-paciente";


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
                    <button className="boton-mi-info">
                    <MdLocalHospital style={{ marginRight: '8px' }} />
                    Mis doctores
                    </button>
                    <hr className="separador"></hr>
                </div>
                
                <button className="boton-generico">Historial de citas</button>
                <button className="boton-generico">Citas programadas</button>
                <button className="boton-generico">Opcion 3</button>
                <button className="boton-generico">Opcion 4</button>
            </section>
            <section className="navegacion">
                <div className="opciones-superiores">
                    <div className="logo-pos">
                        <img className="logo"src={imagen}></img>
                    </div>
                    <div className="botones">
                        <button className="boton-solicitar">Solicitar cita</button>
                        <button className="cerrar-sesion">Cerrar Sesión</button>
                    </div>
                    
                </div>
                <div className="informacion_principal">
                    <Informacion_paciente/>
                </div>
            </section>
        </div>
    )
}