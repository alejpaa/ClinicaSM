import { Outlet } from 'react-router-dom';
import Header from '@components/Header';
import Contactanos from '@components/Contactanos';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header /> {/* Se renderiza UNA sola vez */}
      
      <main className='flex-1'>
        <Outlet /> {/* Aquí cambia solo el contenido */}
      </main>
      
      <Contactanos /> {/* Se renderiza UNA sola vez */}
    </div>
  );
};

export default MainLayout;