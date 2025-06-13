import { Outlet } from 'react-router-dom';
import Contactanos from '../home_page/Contactanos';
import HeaderMedico from './headermedico.jsx';
import MedicoPanelOpciones from './MedicoPanelOpciones.jsx'; // Asegúrate de importarlo correctamente

const MedicoLayout = () => {
  return (
     <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <HeaderMedico />

      {/* Panel de opciones */}
      <MedicoPanelOpciones />

      {/* Contenido dinámico */}
      <main className="flex-1 container mx-auto px-4 mt-6 mb-10">
        <Outlet />
      </main>

      {/* Footer fijo al fondo cuando hay poco contenido */}
      <footer className="bg-blue-800 text-white mt-auto">
        <Contactanos />
      </footer>
    </div>
  );
};

export default MedicoLayout;
