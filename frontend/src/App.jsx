import HomePage from "./components/home_page/HomePage.jsx"
import Login from "./components/login-registro/Login.jsx"
import Registro from "./components/login-registro/Registro.jsx"
import Nosotros from "./components/home_page/Nosotros.jsx"

import Inicio from "./components/medico_inicio/inicio.jsx"
import Perfil from "./components/medico_inicio/perfil.jsx";
 {/* import CIta from "./components/medico_inicio/cita.jsx" 
 */}

import Triaje from "./components/medico_inicio/triaje.jsx"
import PacienteTriaje from "./components/medico_inicio/PacienteTriaje.jsx"
import Horario from "./components/medico_inicio/horario.jsx"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import MedicoLayout from "./components/medico_inicio/MedicoLayout.jsx"

const App = () => {
  return (
    <Router>
      <Routes>
         {/* Rutas generales */}
        <Route path="/" element={<HomePage/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/registro" element={<Registro/>}/>
        <Route path="/nosotros" element={<Nosotros/>}/>
        {/* Puedes agregar más rutas aquí según sea necesario */}

        {/* Rutas anidadas del médico */}
        <Route path="/medico/:id" element={<MedicoLayout />}>
          <Route index element={<Inicio />} />
          <Route path="perfil" element={<Perfil />} />
          {/* <Route path="cita" element={<CIta />} /> */}
          <Route path="triaje" element={<Triaje />} />
          <Route path="triaje/registrar/:id_admision" element={<PacienteTriaje />} />
          <Route path="horario" element={<Horario />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App