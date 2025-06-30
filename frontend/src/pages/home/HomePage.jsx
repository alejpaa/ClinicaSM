import BlocksEspecialidades from './BlocksEspecialidades'
import SearchBar from './SearchBar'
import CarruselImage from './CarruselImage'
import Nosotros from './Nosotros'

import MainLayout from '@layouts/MainLayout'
const HomePage = () => {
  return (
    <>
    <CarruselImage />
    <Nosotros />
    <SearchBar/>
    <BlocksEspecialidades/>
    </>

  )
}

export default HomePage