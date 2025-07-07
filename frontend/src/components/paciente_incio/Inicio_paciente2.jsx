import { Outlet, useParams } from 'react-router-dom';
import { use, useEffect, useState } from 'react';
import axios from 'axios';
import Contactanos from '@components/Contactanos';
import HeaderPaciente from './HeaderPaciente.jsx';
import PacientePanelOpciones from './PacientePanelOpciones.jsx';

const Inicio_paciente2 = () => {

    const idPaciente = localStorage.getItem("id_paciente");
    const [nombreCompleto, setNombreCompleto] = useState("");

    useEffect(() => {
        const obtenerNombrePaciente = async () => {
            try {
                const response = await fetch(`http://localhost:4000/paciente/sesion_iniciada/${idPaciente}`,{
                  credentials: 'include'
                });
                
                if (response.ok) {
                    const data = await response.json();
                    // Manejar tanto la respuesta como objeto directo o array (compatibilidad)
                    const paciente = Array.isArray(data) ? data[0] : data;
                    const nombreCompleto = `${paciente.nombre} ${paciente.apellido_paterno}`;
                    setNombreCompleto(nombreCompleto);
                }
            } catch (error) {
                console.error("Error al cargar datos del paciente", error);
            }
        }
        obtenerNombrePaciente();
    }, []);
  return (
     <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
        <HeaderPaciente nombreMedico={`Bienvenido ${nombreCompleto}`} />


      {/* Panel de opciones */}
      <PacientePanelOpciones />

      {/* Contenido dinámico */}
      <main className="flex-1 container mx-auto px-4 mt-6 mb-10">
        <Outlet  />
      </main>

      {/* Footer fijo al fondo cuando hay poco contenido */}
      <footer className="bg-blue-800 text-white mt-auto">
        <Contactanos />
      </footer>
    </div>
  );
};

export default Inicio_paciente2;
