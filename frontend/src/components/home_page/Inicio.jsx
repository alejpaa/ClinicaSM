import BlocksEspecialidades from '../../pages/home/BlocksEspecialidades';
import CarruselImage from '../../pages/home/CarruselImage';
import SearchBar from './SearchBar';
import Nosotros from './Nosotros';
import Contactanos from './Contactanos';

const Inicio = () => {
  return (
    <div>
        <div>
            <CarruselImage />
            <Nosotros />
            <SearchBar/>
            <BlocksEspecialidades/>
            <Contactanos/>
        </div>
    </div>
  )
}

export default Inicio