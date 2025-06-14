import { use, useState } from "react";
import "./Inicio_paciente.css";
import { FaUser } from 'react-icons/fa';
import imagen from '../../assets/logo_clinica.png';
import { MdLocalHospital } from 'react-icons/md';
import { Informacion_paciente } from "./Informacion-paciente";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";


export const Inicio_paciente = ({})=>{

    const navigate = useNavigate();

    const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    }

    useEffect(() => {
        // Verificar si el paciente está autenticado
        const idPaciente = localStorage.getItem("id_paciente");
        if (!idPaciente) {
            navigate("/"); // Redirigir al login si no hay paciente autenticado
        }
    }, [ navigate]);

    return(
        <div className="inicio">
            <section className="dashboard">
                <div className="top-dashboard">
                    <p className="bienvenido">Bienvenido</p>
                    <p className="bienvenido">{}</p>
                    <button className="boton-mi-info" onClick={() => navigate("mi_informacion")}>
                    <FaUser style={{ marginRight: '8px' }} />
                    Mi información
                    </button>
                    <button className="boton-mi-info" onClick={() => navigate("mis_doctores")}>
                    <MdLocalHospital style={{ marginRight: '8px' }}/>
                    Mis doctores
                    </button>
                    <hr className="separador"></hr>
                </div>
                
                <button className="boton-generico" onClick={() => navigate("historial_citas")} >Historial de citas</button>
                <button className="boton-generico" onClick={() => navigate("citas_programadas")}>Citas programadas</button>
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
                        <button className="cerrar-sesion" onClick={handleLogout}>Cerrar Sesión</button>
                    </div>
                    
                </div>
                <div className="informacion_principal">
                    <Outlet /> {/* ✅ aquí cambian los componentes dinámicamente */}
                </div>
            </section>
        </div>
    )
}