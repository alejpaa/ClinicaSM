import BlocksEspecialidades from './BlocksEspecialidades';
import CarruselImage from './CarruselImage';
import SearchBar from './SearchBar';
import Nosotros from './Nosotros';

const Inicio = () => {
  return (
    <div>
        <div>
            <CarruselImage />
            <Nosotros />
            <SearchBar/>
            <BlocksEspecialidades/>
        </div>
    </div>
  )
}

export default Inicio