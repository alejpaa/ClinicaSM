import BlocksEspecialidades from './BlocksEspecialidades';
import CarruselImage from './CarruselImage';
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