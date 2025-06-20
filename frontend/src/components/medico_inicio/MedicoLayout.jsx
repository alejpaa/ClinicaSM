import { Outlet, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Contactanos from '../home_page/Contactanos';
import HeaderMedico from './headermedico.jsx';
import MedicoPanelOpciones from './MedicoPanelOpciones.jsx';
const MedicoLayout = () => {
  const { id } = useParams();
  const [medico, setMedico] = useState(null);

  useEffect(() => {
    if (!id || medico) return; // Ya está cargado
    const obtenerDatos = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/medico/${id}`);
        setMedico(res.data);
      } catch (error) {
        console.error("Error al cargar datos del médico", error);
      }
    };

    obtenerDatos();
  }, [id, medico]);


  if (!medico) {
    return <p className="text-center mt-10 text-gray-500">Cargando datos del médico...</p>;
  }
  return (
     <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
        <HeaderMedico nombreMedico={`Dr. ${medico.nombre_medico} ${medico.apellido}`} />


      {/* Panel de opciones */}
      <MedicoPanelOpciones medico={medico} />


      {/* Contenido dinámico */}
      <main className="flex-1 container mx-auto px-4 mt-6 mb-10">
        <Outlet context={medico} />
      </main>

      {/* Footer fijo al fondo cuando hay poco contenido */}
      <footer className="bg-blue-800 text-white mt-auto">
        <Contactanos />
      </footer>
    </div>
  );
};

export default MedicoLayout;
