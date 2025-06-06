import BlocksEspecialidades from './BlocksEspecialidades';
import CarruselImage from './CarruselImage';
import SearchBar from './SearchBar';

const Inicio = () => {
  return (
    <div>
        <div>
            <CarruselImage />
            <SearchBar/>
            <BlocksEspecialidades/>
        </div>
    </div>
  )
}

export default Inicio